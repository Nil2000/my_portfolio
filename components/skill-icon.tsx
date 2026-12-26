import type { SimpleIcon } from "simple-icons";
import {
  siBun,
  siCloudflare,
  siCplusplus,
  siCss,
  siCursor,
  siDigitalocean,
  siDocker,
  siDrizzle,
  siExpress,
  siFramer,
  siGit,
  siGithub,
  siGithubactions,
  siGo,
  siHtml5,
  siJavascript,
  siMinio,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siReact,
  siRedis,
  siShadcnui,
  siSpotify,
  siTailwindcss,
  siTurborepo,
  siTypescript,
  siVercel,
} from "simple-icons";

const brands: Record<string, SimpleIcon> = {
  JavaScript: siJavascript,
  HTML: siHtml5,
  CSS: siCss,
  "C++": siCplusplus,
  Go: siGo,
  React: siReact,
  "Next.js": siNextdotjs,
  "Tailwind CSS": siTailwindcss,
  "shadcn/ui": siShadcnui,
  "Framer Motion": siFramer,
  "Node.js": siNodedotjs,
  Express: siExpress,
  Prisma: siPrisma,
  Drizzle: siDrizzle,
  "Drizzle ORM": siDrizzle,
  MinIO: siMinio,
  "Spotify API": siSpotify,
  PostgreSQL: siPostgresql,
  MongoDB: siMongodb,
  Redis: siRedis,
  Docker: siDocker,
  Turborepo: siTurborepo,
  "Digital Ocean": siDigitalocean,
  Vercel: siVercel,
  "Cloudflare R2": siCloudflare,
  "GitHub Actions": siGithubactions,
  Git: siGit,
  GitHub: siGithub,
  Cursor: siCursor,
};

// Used where the official hex is unreadable on one of the two themes.
const fillOverrides: Record<string, string> = {
  Prisma: "fill-[#5a67d8] dark:fill-[#7f8cf5]",
  Drizzle: "fill-[#6f9400] dark:fill-[#c5f74f]",
  "Drizzle ORM": "fill-[#6f9400] dark:fill-[#c5f74f]",
};

/** Near-black brands follow the text colour so they show in dark mode. */
function brandFill(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
  const luma = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return luma < 0.25 ? "currentColor" : `#${hex}`;
}

// ponytail: simple-icons has no Zustand mark (the official bear SVG is hundreds of paths). Ears + head read at chip size; swap in a real path if one lands upstream.
function ZustandMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <circle cx="7" cy="8.2" r="2.5" />
      <circle cx="17" cy="8.2" r="2.5" />
      <circle cx="12" cy="14" r="6" />
    </svg>
  );
}

function RestMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M9.1 4.6C7.2 5.9 6.2 7.5 6.2 9.4c0 1.2.6 2 1.6 2.4-1 .4-1.6 1.2-1.6 2.4 0 1.9 1 3.5 2.9 4.8v-2.2c-1.1-.8-1.6-1.6-1.6-2.6s.5-1.8 1.6-2.6l.7-.4v-1.6l-.7-.4c-1.1-.8-1.6-1.6-1.6-2.6s.5-1.8 1.6-2.6V4.6zm5.8 0v2.2c1.1.8 1.6 1.6 1.6 2.6s-.5 1.8-1.6 2.6l-.7.4v1.6l.7.4c1.1.8 1.6 1.6 1.6 2.6s-.5 1.8-1.6 2.6v2.2c1.9-1.3 2.9-2.9 2.9-4.8 0-1.2-.6-2-1.6-2.4 1-.4 1.6-1.2 1.6-2.4 0-1.9-1-3.5-2.9-4.8z" />
    </svg>
  );
}

function CicdMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <circle cx="5.5" cy="12" r="3.2" />
      <circle cx="18.5" cy="12" r="3.2" />
      <path d="M8.2 10.7h7.6v2.6H8.2z" />
    </svg>
  );
}

// simple-icons has no mark for the next three, so these are plain symbols, not logos.
function ShieldMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="#8b5cf6">
      <path
        fillRule="evenodd"
        d="M12 1.5 3 5v6.5c0 5.2 3.7 9.4 9 11 5.3-1.6 9-5.8 9-11V5l-9-3.5Zm0 6.2a2.4 2.4 0 0 1 1.2 4.5l.6 4.1h-3.6l.6-4.1A2.4 2.4 0 0 1 12 7.7Z"
      />
    </svg>
  );
}

function SocketMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="#0d9488">
      <path d="M16 2.5 22.5 8 16 13.5v-4H2v-3h14v-4ZM8 10.5v4h14v3H8v4L1.5 16 8 10.5Z" />
    </svg>
  );
}

function ShapesMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#e07a5f" d="M12 1.5 17.5 11h-11L12 1.5Z" />
      <circle fill="#6fb596" cx="6.5" cy="17.5" r="4.75" />
      <path fill="#6a70b8" d="M13.25 13h9v9h-9z" />
    </svg>
  );
}

// The simple-icons path cuts the face out, so a dark shape behind it draws the eyes.
function BunMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <ellipse cx="12" cy="13" rx="9.5" ry="7" fill="#3b2a20" />
      <path fill="#eebd8c" d={siBun.path} />
    </svg>
  );
}

function TypeScriptMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#fff" d="M2 2h20v20H2z" />
      <path fill={`#${siTypescript.hex}`} d={siTypescript.path} />
    </svg>
  );
}

export default function SkillIcon({ name }: { name: string }) {
  if (name === "Zustand") return <ZustandMark />;
  if (name === "REST APIs") return <RestMark />;
  if (name === "CI/CD") return <CicdMark />;

  if (name === "NextAuth") return <ShieldMark />;
  if (name === "WebSockets") return <SocketMark />;
  if (name === "Manim") return <ShapesMark />;

  if (name === "Bun") return <BunMark />;
  if (name === "TypeScript") return <TypeScriptMark />;

  const brand = brands[name];
  if (brand) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill={brandFill(brand.hex)}
      >
        <path d={brand.path} className={fillOverrides[name]} />
      </svg>
    );
  }

  if (process.env.NODE_ENV === "development") {
    throw new Error(`Missing skill icon: ${name}`);
  }

  return null;
}
