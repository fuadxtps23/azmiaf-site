// Single source of portfolio content. Edit here, not in the page template.

export const profile = {
	name: "Azmi Althifa Fuadya",
	handle: "Azmi A. F.",
	shortName: "Fuad",
	headline: "SMK Software Development Student | Linux & Web Development Enthusiast",
	tagline:
		"A young Software Engineering student who enjoys digging into how systems work — from web apps and Linux down to hardware.",
	status: "Vocational High School — Software Engineering",
	focus: ["Web development", "Linux", "System administration", "Cloud native basics", "Electronics", "Audio", "IoT", "Photography", "Videography"],
} as const;

export const about = [
	"I'm Azmi Althifa Fuadya, but you can call me Fuad. I'm a software development student with a strong curiosity about technology and how things work. My interests go beyond coding, spanning Linux, system tinkering, mobile device modification, electronics, and audio. I enjoy exploring different fields, experimenting with ideas, and learning through hands-on projects.",
	"I believe there's always something new to discover beneath the surface of technology. Whether I'm building web applications, experimenting with Linux on mobile devices, troubleshooting hardware, or exploring audio systems, I enjoy the process of figuring things out. I'm always curious, always experimenting, and always building something new."
] as const;

type Level = "used" | "learning" | "exploring";

export const techLevels: Record<Level, string> = {
	used: "Used in projects",
	learning: "Currently learning",
	exploring: "Exploring",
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
		group: "Linux & Infrastructure",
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
			{ name: "Drivers & firmware", level: "exploring" },
			{ name: "ALSA / PipeWire", level: "exploring" },
			{ name: "DRM/KMS", level: "exploring" },
		],
	},
	{
		group: "Photography & Videography",
		items: [
			{ name: "Camera basics", level: "used" },
			{ name: "Lens basics", level: "used" },
			{ name: "Camera angle & movement", level: "learning" },
			{ name: "Video recording", level: "used" },
			{ name: "Color grading", level: "learning" },
			{ name: "Editing", level: "learning" },
			{ name: "Cinematography", level: "learning" },
			{ name: "Audio recording & sound design", level: "exploring" },
		],
	},
];

export type ProjectStatus = "active" | "learning" | "personal" | "log";

export const projectStatusLabel: Record<ProjectStatus, string> = {
	active: "Active experiment",
	learning: "Learning lab",
	personal: "Personal experiment",
	log: "Engineering log — analysis stage",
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
			"Mainline Linux bring-up and Linux userspace for the Xiaomi Redmi Note 11 (Qualcomm SM6225, codename spes/spesn). Not just a terminal inside Android, but an attempt at a Linux-first experience on mobile hardware.",
		points: [
			"Evaluating the SM6225 mainline kernel and device support",
			"Arch Linux ARM Generic AArch64 root filesystem and boot testing",
			"Debugging Wi-Fi, audio, display, input, and touchscreen",
			"Investigating touchscreen recovery after display sleep/wake",
		],
		tech: ["Arch Linux ARM", "Linux mainline", "Device Tree", "DRM/KMS", "systemd", "FocalTech"],
	},
	{
		no: "02",
		name: "JelajahNusa Local Cloud Lab",
		status: "learning",
		summary:
			"A locally run cloud application simulation: booking website, REST API, database, analytics, containerization, and CI/CD pipeline without paid cloud resources.",
		points: [
			"Multi-service setup orchestrated with Docker Compose",
			"Endpoints: /api/health, /api/version, /api/bookings",
			"Analytics and ETL with DuckDB, simple rule-based sentiment analysis",
			"Build pipeline and image management in a local registry",
		],
		tech: ["Docker", "PHP 8", "Node.js 20", "MySQL 8", "Python 3.12", "Nginx", "DuckDB", "GitHub Actions"],
	},
	{
		no: "03",
		name: "Home Lab Linux",
		status: "personal",
		summary:
			"Small-device and networking experiments for running self-hosted services and practicing day-to-day Linux system administration.",
		points: [
			"HP ProBook 630 G8 as daily Linux workstation",
			"Asus X200MA as home server, B860H STB running Armbian",
			"CasaOS, Syncthing, remote access, and container-based services",
			"MikroTik RB951Ui-2HnD for networking experiments",
		],
		tech: ["Debian", "Arch Linux", "Armbian", "Docker", "Syncthing", "MikroTik"],
	},
	{
		no: "04",
		name: "Honda Kirana 125 Electrical System",
		status: "log",
		summary:
			"Initial electrical system analysis: stabilizing voltage supply from the wiring harness before feeding downstream circuits. Still in the analysis and inspection planning stage, not a completed repair.",
		points: [
			"DC voltage measurements and tracing fault sources on the PCB",
			"Evaluating regulator/step-down and Zener diode options",
			"Reading electrical diagrams and component datasheets",
			"Practicing the separation between measurement, diagnosis, and circuit design",
		],
		tech: ["DC measurement", "Regulator", "Zener diode", "Diagrams & datasheets"],
	},
];

export const notes = [
	{
		title: "Touchscreen after display wake",
		project: "SPES Linux",
		body: "Display, input, and touch already work, but after turning the screen off and back on the touchscreen doesn't fully recover yet. Status: investigation ongoing.",
	},
	{
		title: "Audio detected in ALSA, userspace unfinished",
		project: "SPES Linux",
		body: "ALSA detects the device as SM6225-WCD9370-WSA8810-Speaker- with several playback and capture PCMs. PipeWire integration is still being traced — device detection isn't the same as working desktop audio.",
	},
	{
		title: "Debugging from logs, not guesses",
		project: "JelajahNusa",
		body: "Most troubleshooting is done by reading container logs, checking service status, and testing endpoints one by one before jumping to conclusions.",
	},
] as const;

export const socials: { name: string; label: string; url: string; icon: string; note: string }[] = [
	{
		name: "GitHub",
		label: "@fuadxtps23",
		url: "https://github.com/fuadxtps23/",
		icon: "github",
		note: "Code and repositories",
	},
	{
		name: "YouTube 1",
		label: "@ntxd123",
		url: "https://www.youtube.com/@ntxd123",
		icon: "youtube",
		note: "Channel",
	},{
		name: "YouTube 2",
		label: "@agakserumemang",
		url: "https://www.youtube.com/@agakserumemang",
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
		label: "player profile",
		url: "https://osu.ppy.sh/users/39379671",
		icon: "osu",
		note: "Rhythm games",
	},
	{
		name: "Discord",
		label: "community invite",
		url: "https://discord.gg/epHeMkfecR",
		icon: "discord",
		note: "Community server",
	},
	{
		name: "Steam",
		label: "player profile",
		url: "https://steamcommunity.com/id/WelcomeToGlitchFuadProfile/",
		icon: "steam",
		note: "Games",
	},
	{
		name: "WhatsApp",
		label: "group chat",
		url: "https://chat.whatsapp.com/BJcrsK5nk1gCV8gVLmTxR2",
		icon: "whatsapp",
		note: "Community chat",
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
	note: "Reach out via email below, or fastest through GitHub and the Discord server.",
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
	["#about", "About"],
	["#projects", "Projects"],
	["#notes", "Notes"],
	["#gallery", "Gallery"],
	["#skills", "Skills"],
	["#contact", "Contact"],
] as const;
