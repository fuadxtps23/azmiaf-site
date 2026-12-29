// Satu sumber konten portofolio. Edit di sini, jangan di halaman.

export const profile = {
	name: "Azmi Althifa Fuadya",
	handle: "Azmi A. F.",
	shortName: "Fuad",
	headline: "SMK Software Development Student | Linux & Web Development Enthusiast",
	tagline:
		"Pelajar muda di jurusan Rekayasa Perangkat Lunak yang senang mempelajari cara kerja suatu sistem dari aplikasi web, Linux, sampai perangkat keras.",
	status: "Pelajar SMK — RPL/PPLG",
	focus: ["Pemrograman web", "Linux", "Administrasi sistem", "Cloud native dasar", "Elektronik", "Audio", "IoT"],
} as const;

export const about = [
	"Fuad tidak hanya tertarik membuat aplikasi, tetapi juga senang memahami cara kerja perangkat dan sistem di baliknya. Hobinya mencakup pemrograman, Linux, oprek dan modifikasi HP, elektronik, audio, eksperimen perangkat keras, serta rhythm games.",
	"Di dunia software, ia membangun aplikasi web, API, dan lab container. Di dunia sistem, ia bereksperimen dengan distribusi Linux dan kernel mainline pada perangkat mobile. Di sisi hardware, ia tertarik pada rangkaian elektronik, kelistrikan kendaraan, kestabilan tegangan, serta sistem audio.",
	"Yang paling ia nikmati adalah prosesnya: membongkar masalah, membaca dokumentasi, mencoba pendekatan teknis, mengamati hasil pengujian, lalu mendokumentasikan apa yang berhasil dan apa yang masih perlu diperbaiki.",
] as const;

type Level = "used" | "learning" | "exploring";

export const techLevels: Record<Level, string> = {
	used: "Dipakai di proyek",
	learning: "Sedang dipelajari",
	exploring: "Eksplorasi",
};

export const stacks: { group: string; items: { name: string; level: Level }[] }[] = [
	{
		group: "Web",
		items: [
			{ name: "PHP", level: "used" },
			{ name: "Laravel", level: "used" },
			{ name: "Tailwind CSS", level: "used" },
			{ name: "JavaScript", level: "used" },
			{ name: "Node.js", level: "used" },
		],
	},
	{
		group: "Backend & Data",
		items: [
			{ name: "REST API", level: "used" },
			{ name: "MySQL", level: "used" },
			{ name: "Python", level: "learning" },
			{ name: "DuckDB", level: "learning" },
			{ name: "ETL & analytics", level: "learning" },
		],
	},
	{
		group: "Linux & Infrastruktur",
		items: [
			{ name: "Arch Linux", level: "used" },
			{ name: "Debian", level: "used" },
			{ name: "systemd", level: "used" },
			{ name: "Git & GitHub", level: "used" },
			{ name: "Docker Compose", level: "learning" },
			{ name: "GitHub Actions", level: "learning" },
			{ name: "Nginx", level: "learning" },
			{ name: "Armbian", level: "exploring" },
		],
	},
	{
		group: "Systems Exploration",
		items: [
			{ name: "ARM64 / SM6225", level: "exploring" },
			{ name: "Linux mainline", level: "exploring" },
			{ name: "Device tree", level: "exploring" },
			{ name: "Driver & firmware", level: "exploring" },
			{ name: "ALSA / PipeWire", level: "exploring" },
			{ name: "DRM/KMS", level: "exploring" },
		],
	},
];

export type ProjectStatus = "active" | "learning" | "personal" | "log";

export const projectStatusLabel: Record<ProjectStatus, string> = {
	active: "Eksperimen aktif",
	learning: "Lab pembelajaran",
	personal: "Eksperimen pribadi",
	log: "Engineering log — tahap analisis",
};

export const projects: {
	no: string;
	name: string;
	status: ProjectStatus;
	summary: string;
	points: string[];
	tech: string[];
}[] = [
	{
		no: "01",
		name: "SPES Linux",
		status: "active",
		summary:
			"Bring-up Linux mainline dan userspace Linux untuk Xiaomi Redmi Note 11 (Qualcomm SM6225, codename spes/spesn). Bukan sekadar terminal di Android, tapi mencoba pengalaman Linux-first di perangkat mobile.",
		points: [
			"Evaluasi kernel mainline SM6225 dan dukungan perangkat",
			"Root filesystem Arch Linux ARM Generic AArch64, uji boot",
			"Debug Wi-Fi, audio, display, input, dan touchscreen",
			"Investigasi touchscreen setelah display mati lalu menyala lagi",
		],
		tech: ["Arch Linux ARM", "Linux mainline", "Device Tree", "DRM/KMS", "systemd", "FocalTech"],
	},
	{
		no: "02",
		name: "JelajahNusa Local Cloud Lab",
		status: "learning",
		summary:
			"Simulasi proyek cloud application yang dijalankan lokal: website booking, REST API, database, analytics, containerization, dan pipeline CI/CD tanpa resource cloud berbayar.",
		points: [
			"Beberapa layanan dijalankan dengan Docker Compose",
			"Endpoint /api/health, /api/version, /api/bookings",
			"Analytics dan ETL dengan DuckDB, analisis sentimen berbasis aturan sederhana",
			"Build pipeline dan pengelolaan image di registry lokal",
		],
		tech: ["Docker", "PHP 8", "Node.js 20", "MySQL 8", "Python 3.12", "Nginx", "DuckDB", "GitHub Actions"],
	},
	{
		no: "03",
		name: "Home Lab Linux",
		status: "personal",
		summary:
			"Eksperimen perangkat kecil dan jaringan untuk menjalankan layanan self-hosted serta belajar administrasi sistem Linux sehari-hari.",
		points: [
			"HP ProBook 630 G8 sebagai workstation Linux",
			"Asus X200MA sebagai server rumahan, STB B860H dengan Armbian",
			"CasaOS, Syncthing, remote access, dan layanan berbasis container",
			"MikroTik RB951Ui-2HnD untuk eksperimen jaringan",
		],
		tech: ["Debian", "Arch Linux", "Armbian", "Docker", "Syncthing", "MikroTik"],
	},
	{
		no: "04",
		name: "Kelistrikan Honda Kirana 125",
		status: "log",
		summary:
			"Analisis awal sistem kelistrikan: menstabilkan suplai tegangan dari jalur kabel sebelum dipakai rangkaian berikutnya. Masih tahap analisis dan perencanaan pemeriksaan, belum perbaikan selesai.",
		points: [
			"Pengukuran tegangan DC dan identifikasi sumber masalah pada PCB",
			"Pertimbangan regulator/step-down dan dioda Zener",
			"Membaca diagram serta datasheet kelistrikan",
			"Latihan membedakan pengukuran, diagnosis, dan desain rangkaian",
		],
		tech: ["Pengukuran DC", "Regulator", "Dioda Zener", "Diagram & datasheet"],
	},
];

export const notes = [
	{
		title: "Touchscreen setelah display wake",
		project: "SPES Linux",
		body: "Display, input, dan sentuhan sudah berjalan, tapi setelah layar dimatikan lalu dinyalakan kembali touchscreen belum pulih sepenuhnya. Status: investigasi berjalan.",
	},
	{
		title: "Audio terdeteksi ALSA, userspace belum tuntas",
		project: "SPES Linux",
		body: "Perangkat ALSA terdeteksi sebagai SM6225-WCD9370-WSA8810-Speaker- dengan beberapa PCM playback dan capture. Integrasi ke PipeWire masih bagian yang sedang ditelusuri — deteksi perangkat belum sama dengan audio desktop yang berfungsi penuh.",
	},
	{
		title: "Belajar dari log, bukan tebakan",
		project: "JelajahNusa",
		body: "Sebagian besar troubleshooting dikerjakan dengan membaca log container, status service, dan menguji endpoint satu per satu sebelum menyimpulkan penyebab.",
	},
] as const;

export const socials: { name: string; label: string; url: string; icon: string; note: string }[] = [
	{
		name: "GitHub",
		label: "@fuadxtps23",
		url: "https://github.com/fuadxtps23/",
		icon: "github",
		note: "Kode dan repositori",
	},
	{
		name: "YouTube",
		label: "@ntxd123",
		url: "https://www.youtube.com/@ntxd123",
		icon: "youtube",
		note: "Channel",
	},
	{
		name: "Instagram",
		label: "@fuad.arch",
		url: "https://www.instagram.com/fuad.arch/",
		icon: "instagram",
		note: "Personal",
	},
	{
		name: "osu!",
		label: "profil pemain",
		url: "https://osu.ppy.sh/users/39379671",
		icon: "osu",
		note: "Rhythm games",
	},
	{
		name: "Discord",
		label: "undangan komunitas",
		url: "https://discord.gg/epHeMkfecR",
		icon: "discord",
		note: "Server komunitas",
	},
	{
		name: "Email",
		label: "fusibleheckyeah@proton.me",
		url: "mailto:fusibleheckyeah@proton.me",
		icon: "protonmail",
		note: "Email",
	},
];

export const contact = {
	email: "fusibleheckyeah@proton.me",
	note: "Bisa hubungi lewat email di bawah, atau paling cepat lewat GitHub dan server Discord.",
} as const;

export const fastfetch = [
	["User", "fuad"],
	["Role", "Student · Dev · Engineer"],
	["School", "SMKN 1 Katapang — RPL / PPLG"],
	["Daily OS", "Arch Linux"],
	["Lab OS", "Debian · Armbian · Arch ARM"],
	["Stack", "PHP · Laravel · Node.js · Docker"],
	["Hardware", "SM6225 · ProBook 630 G8 · Kirana 125"],
	["Focus", "Web · Linux · Systems · IoT"],
] as const;

export const nav = [
	["#tentang", "Tentang"],
	["#proyek", "Proyek"],
	["#catatan", "Catatan"],
	["#fokus", "Skill"],
	["#kontak", "Kontak"],
] as const;
