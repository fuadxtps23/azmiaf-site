// Galeri: taruh file foto di src/assets/gallery/ lalu daftarkan judulnya di sini.
// Tanggal dari EXIF (DateTimeOriginal), orientasi dari EXIF Orientation (5-8 = portrait);
// fallback ke mtime file kalau EXIF tidak ada.
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import type { ImageMetadata } from "astro";
import exifr from "exifr";

export const galleryTitles: Record<string, string> = {
	// "contoh-foto.jpg": "Judul foto",
};

const EXTS = /\.(jpe?g|png|webp|avif|tiff?)$/i;

export type Photo = {
	file: string;
	title: string;
	date: Date;
	img: ImageMetadata;
	/** URL file asli (tanpa optimasi) — untuk toggle original & download */
	orig: string;
	portrait: boolean;
};

let cache: Photo[] | undefined;

export async function getGallery(): Promise<Photo[]> {
	if (cache) return cache;
	const images = import.meta.glob<ImageMetadata>(
		"../assets/gallery/*.{jpg,jpeg,png,webp,avif,tif,tiff,JPG,JPEG,PNG,WEBP,AVIF,TIF,TIFF}",
		{ eager: true, import: "default" },
	);
	const originals = import.meta.glob<string>(
		"../assets/gallery/*.{jpg,jpeg,png,webp,avif,tif,tiff,JPG,JPEG,PNG,WEBP,AVIF,TIF,TIFF}",
		{ eager: true, query: "?url", import: "default" },
	);
	const dir = path.resolve("src/assets/gallery");
	const out: Photo[] = [];
	for (const [p, img] of Object.entries(images)) {
		const file = path.basename(p);
		const abs = path.join(dir, file);
		let date: Date | undefined;
		let orientation = 1;
		try {
			const ex = await exifr.parse(await readFile(abs), {
				pick: ["DateTimeOriginal", "CreateDate", "Orientation"],
			});
			date = ex?.DateTimeOriginal ?? ex?.CreateDate;
			orientation = ex?.Orientation ?? 1;
		} catch {
			/* EXIF rusak/absen -> pakai mtime */
		}
		if (!date) date = (await stat(abs)).mtime;
		const swapped = orientation >= 5 && orientation <= 8; // orientasi 5-8 menukar lebar/tinggi
		const portrait = swapped ? img.width > img.height : img.height > img.width;
		out.push({
			file,
			title: galleryTitles[file] ?? file.replace(EXTS, ""),
			date,
			img,
			orig: originals[p] ?? img.src,
			portrait,
		});
	}
	out.sort((a, b) => +b.date - +a.date);
	cache = out;
	return out;
}

export const formatDate = (d: Date) =>
	new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", year: "numeric" }).format(d);
