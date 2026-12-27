// ─── Types ───────────────────────────────────────────

export interface SocialLink {
  platform: string;
  url: string;
  icon: "Github" | "Linkedin" | "X";
}

export interface HeroData {
  name: string;
  role: string;
  description: string;
  status: {
    available: boolean;
    label: string;
  };
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl: string;
  period: string;
  highlights: string[];
  technologies: string[];
}

export interface Project {
  id: string;
  title: string;
  /** One or two lines for the homepage. */
  summary: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  repoUrl?: string;
  image: string;
  /** Path to a short recording. Shown in place of the image when set. */
  video?: string;
  featured: boolean;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface ContactData {
  heading: string;
  description: string;
  email: string;
  bookingUrl: string;
}

export const xHandle = "@I_AM_Nilabhra";

export function isExternalUrl(url: string) {
  return url.startsWith("http://") || url.startsWith("https://");
}

// Google Drive share link. The resume link stays off the page until this is set.
export const resumeUrl =
  "https://drive.google.com/file/d/1flalQNS2a8n6qJ0jnVG5_kl_F6MyxDIT/view";

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  profileImage: string;
}

// ─── Data ────────────────────────────────────────────

export const siteConfig: SiteConfig = {
  name: "Nilabhra Adhikari",
  title: "Nilabhra Adhikari — Full-Stack Engineer",
  description:
    "Full-stack engineer. I ship the queue, the worker, and the UI on top of them.",
  url: "https://www.nilabhra.info",
  profileImage: "/my-pfp.jpg",
};

export const socialLinks: SocialLink[] = [
  { platform: "GitHub", url: "https://github.com/nil2000", icon: "Github" },
  {
    platform: "LinkedIn",
    url: "https://linkedin.com/in/nilabhraadhikari",
    icon: "Linkedin",
  },
  {
    platform: "X",
    url: "https://x.com/I_AM_Nilabhra",
    icon: "X",
  },
];

export const heroData: HeroData = {
  name: "Nilabhra Adhikari",
  role: "Full-stack engineer",
  description: "I ship the queue, the worker, and the UI on top of them.",
  status: {
    available: true,
    label: "Available for work",
  },
};

export const experiences: Experience[] = [
  {
    id: "exp-1",
    role: "Associate Software Engineer",
    company: "Accenture",
    companyUrl: "https://www.accenture.com",
    period: "Jul 2023 — Present",
    highlights: [
      "Building a translation app with React and Context API on a Flask backend.",
      "Developed responsive web apps with .NET MVC, with secure file operations on Azure Blob Storage.",
      "Integrated a web app with Salesforce for data exchange, working with the Salesforce team and private design libraries.",
    ],
    technologies: [
      "React",
      "Context API",
      "Flask",
      ".NET MVC",
      "Azure Blob Storage",
      "Salesforce",
    ],
  },
  {
    id: "exp-2",
    role: "Software Engineer Intern",
    company: "Coral",
    companyUrl: "https://www.linkedin.com/company/hydracoral",
    period: "Jan 2023 — Apr 2023",
    highlights: [
      "Built a mobile app from scratch with Flutter, integrating public APIs for core functionality.",
      "Shipped one-to-one encrypted chat, video and audio calling, and a scratch-card rewards system.",
      "Integrated Razorpay payments and pair-programmed with the team to debug and ship a production-ready app.",
    ],
    technologies: ["Flutter", "REST APIs", "Razorpay", "WebRTC"],
  },
];

export const projects: Project[] = [
  {
    id: "proj-1",
    title: "Testiflow",
    summary:
      "Collect text and video testimonials through a public link, review them in a dashboard, and embed the best ones as a Wall of Love.",
    description:
      "A testimonials collection and showcase platform. Create spaces, collect text and video testimonials via public links, manage them in an admin dashboard, and publish an embeddable Wall of Love — with async spam, sentiment, and transcription analysis via a Redis-backed worker.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "MinIO",
      "NextAuth",
    ],
    repoUrl: "https://github.com/Nil2000/100x-testimonial",
    liveUrl: "https://testiflow.nilabhra.info",
    featured: true,
    image: "/testiflow.png",
  },
  {
    id: "proj-2",
    title: "Cursor 2D Animation",
    summary:
      "Describe an animation in chat and get a rendered video back. A Bun worker runs Manim in Docker.",
    description:
      "A full-stack app for creating and rendering 2D animation videos from chat-driven prompts. The Next.js app enqueues render jobs to Redis; a Bun worker runs Manim in Docker and uploads output to S3-compatible storage.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Drizzle ORM",
      "PostgreSQL",
      "Redis",
      "Bun",
      "Docker",
      "Manim",
    ],
    repoUrl: "https://github.com/Nil2000/Cursor-2d-animation",
    featured: false,
    image: "/cursor-2d-animation.png",
  },
  {
    id: "proj-3",
    title: "Spotofy",
    summary:
      "Shared Spotify sessions where guests request songs and upvote what plays next, in real time.",
    description:
      "Listen to music together. Hosts create shared Spotify listening sessions — guests join, request songs, upvote tracks, and see the queue update in real time over WebSockets.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "WebSockets",
      "Spotify API",
      "Turborepo",
      "Bun",
    ],
    repoUrl: "https://github.com/Nil2000/spotofy",
    featured: false,
    image: "/spotofy.png",
  },
];

export const skills: Skill[] = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "HTML", "CSS", "C++", "Go"],
  },
  {
    category: "Frontend",
    items: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "Zustand",
    ],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "REST APIs", "Prisma", "Drizzle"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MongoDB", "Redis"],
  },
  {
    category: "DevOps & Tools",
    items: [
      "Docker",
      "Turborepo",
      "Digital Ocean",
      "Vercel",
      "Cloudflare R2",
      "GitHub Actions",
      "CI/CD",
      "Git",
      "GitHub",
      "Cursor",
    ],
  },
];

export const contactData: ContactData = {
  heading: "Contact",
  description:
    "Open to new roles. Questions, project ideas, and hellos all land in the same inbox.",
  email: "nilabhra09b.net@gmail.com",
  bookingUrl: "https://calendar.app.google/imEywqwhXRMxYLpd6",
};
