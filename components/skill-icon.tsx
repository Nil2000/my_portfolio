import type { SimpleIcon } from "simple-icons";
import {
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
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPrisma,
  siReact,
  siRedis,
  siShadcnui,
  siTailwindcss,
  siTurborepo,
  siTypescript,
  siVercel,
} from "simple-icons";

const brands: Record<string, SimpleIcon> = {
  TypeScript: siTypescript,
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

function brandFill(hex: string) {
  const r = Number.parseInt(hex.slice(0, 2), 16);
  const g = Number.parseInt(hex.slice(2, 4), 16);
  const b = Number.parseInt(hex.slice(4, 6), 16);
  const y = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  if (y < 0.25) return "currentColor";
  if (y > 0.72) {
    const shade = 0.55;
    return `rgb(${Math.round(r * shade)} ${Math.round(g * shade)} ${Math.round(b * shade)})`;
  }
  return `#${hex}`;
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

export default function SkillIcon({ name }: { name: string }) {
  if (name === "Zustand") return <ZustandMark />;
  if (name === "REST APIs") return <RestMark />;
  if (name === "CI/CD") return <CicdMark />;

  const brand = brands[name];
  if (brand) {
    return (
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        fill={brandFill(brand.hex)}
      >
        <path d={brand.path} />
      </svg>
    );
  }

  if (process.env.NODE_ENV === "development") {
    throw new Error(`Missing skill icon: ${name}`);
  }

  return null;
}
