// Screenshot halaman /og (1200x630) -> public/og.png untuk kartu share Discord/OG.
// Jalankan setelah `astro build`: node scripts/og.mjs
import { chromium } from "playwright";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname } from "node:path";

const DIST = "dist";
const OUT = join("public", "og.png"); // dipakai ulang oleh astro build berikutnya (public -> dist)
const TYPES = {
	".html": "text/html; charset=utf-8",
	".css": "text/css",
	".js": "text/javascript",
	".svg": "image/svg+xml",
	".png": "image/png",
	".ico": "image/x-icon",
	".woff2": "font/woff2",
};

const server = createServer(async (req, res) => {
	const url = decodeURIComponent((req.url || "/").split("?")[0]);
	let file = join(DIST, url.endsWith("/") ? url + "index.html" : url);
	try {
		const body = await readFile(file);
		res.writeHead(200, { "content-type": TYPES[extname(file)] || "application/octet-stream" });
		res.end(body);
	} catch {
		res.writeHead(404).end();
	}
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(`${base}/og/`, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: OUT });
await browser.close();
server.close();
console.log(`og.png ditulis: ${OUT}`);
