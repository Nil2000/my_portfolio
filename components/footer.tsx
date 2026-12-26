import VisitorCount from "@/components/visitor-count";
import { siteConfig } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-2xl px-4">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-border py-6 text-xs text-muted-foreground">
        <p>
          &copy; {new Date().getFullYear()} {siteConfig.name}
        </p>
        <VisitorCount />
      </div>
    </footer>
  );
}
