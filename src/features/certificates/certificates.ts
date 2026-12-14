import type { ImageMetadata } from "astro";

import angular from "./assets/angular-certificate-udemy.jpg";
import claudeCode from "./assets/claudecode-certificate.jpg";
import introToCybersecurity from "./assets/intro-to-cybersecurity.png";
import networkTechnician from "./assets/cisco-network-technician-badge.png";
import nextjs from "./assets/nextjs-certificate-udemy.jpg";
import react from "./assets/react-certificate-udemy.jpg";
import typescript from "./assets/typescript-certificate-udemy.jpg";

export interface Certificate {
	title: string;
	year: number;
	// Course name as printed on the certificate, when the title is only the technology.
	course?: string;
	// Who taught or issued it, in reading order.
	issuer: readonly string[];
	// What the course covers, where no project shows it.
	covers?: string;
	// Id of the project built with it (src/content/projects/<id>.md).
	project?: string;
	// Id of the case study that puts it into practice (src/content/case-studies/<id>.md).
	caseStudy?: string;
	image: ImageMetadata;
	// Official verification page: it wins over the image.
	verifyUrl?: string;
}

const UDEMY = ["Maximilian Schwarzmüller", "Udemy"] as const;
// Cisco courses, not the exam certification: never call them "Cisco Certified" or "CCST".
const NETACAD = ["Cisco Networking Academy", "course"] as const;

// Order from the marketing note: the front-end stack first, networking last.
export const certificates: readonly Certificate[] = [
	{
		title: "React",
		year: 2025,
		course: "React - The Complete Guide 2025 (incl. Next.js, Redux)",
		issuer: UDEMY,
		project: "clockwise",
		image: react,
	},
	{
		title: "TypeScript",
		year: 2025,
		course: "Understanding TypeScript",
		issuer: UDEMY,
		project: "shelfspot",
		image: typescript,
	},
	{
		title: "Next.js",
		year: 2026,
		course: "Next.js & React - The Complete Guide",
		issuer: UDEMY,
		project: "nexcoin",
		image: nextjs,
	},
	{
		title: "Angular",
		year: 2026,
		course: "Angular - The Complete Guide",
		issuer: UDEMY,
		project: "zenith-dashboard",
		image: angular,
	},
	{
		title: "Claude Code",
		year: 2026,
		course: "Claude Code - The Practical Guide",
		issuer: UDEMY,
		project: "jobtracker",
		image: claudeCode,
	},
	{
		title: "Network Technician Career Path",
		year: 2026,
		issuer: NETACAD,
		covers: "IPv4 and IPv6, transport protocols, DNS and DHCP, network troubleshooting.",
		caseStudy: "from-emailjs-to-astro-actions",
		image: networkTechnician,
	},
	{
		title: "Introduction to Cybersecurity",
		year: 2025,
		issuer: NETACAD,
		covers: "Common threats and basic defences: HTTPS, personal data, safe behaviour online.",
		image: introToCybersecurity,
	},
];
