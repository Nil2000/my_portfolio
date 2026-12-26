import Link from "next/link";
import LocalTime from "@/components/local-time";
import ThemeToggle from "@/components/theme-toggle";
import { siteConfig } from "@/data/portfolio";
import { cn, linkFocus } from "@/lib/utils";

const initials = siteConfig.name
  .split(" ")
  .map((part) => part[0])
  .join("");

export default function Header() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-12 w-full max-w-2xl items-center justify-between px-4">
        <Link
          href="/"
          aria-label={`${siteConfig.name}, home`}
          className={cn("text-sm font-semibold text-foreground", linkFocus)}
        >
          {initials}
        </Link>
        <div className="-me-2 flex items-center gap-3">
          <LocalTime />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
