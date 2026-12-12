"use client";

import { useState } from "react";
import Link from "next/link";
import UnorderedListIcon from "@/components/ui/unordered-list-icon";
import XIcon from "@/components/ui/x-icon";
import { motion, useReducedMotion } from "motion/react";
import { sections, siteConfig } from "@/data/portfolio";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/theme-toggle";
import TextSwap from "@/components/text-swap";
import { useActiveSection } from "@/hooks/use-active-section";
import { enter } from "@/lib/motion";
import { cn, linkFocus } from "@/lib/utils";

const navSections = sections.filter((section) => section.showInNav);
const repoName = `${siteConfig.name.split(" ")[0].toLowerCase()}/portfolio`;

const activeCue =
  "aria-[current=true]:underline aria-[current=true]:decoration-status-ink aria-[current=true]:underline-offset-4";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const activeId = useActiveSection();
  const active = navSections.find((section) => section.id === activeId);
  const headerEnter = enter(reduceMotion);

  return (
    <motion.header
      initial={headerEnter.hidden}
      animate={headerEnter.shown}
      transition={headerEnter.transition}
      className="fixed top-0 z-50 w-full border-b border-border bg-background/85 backdrop-blur-md"
    >
      <nav className="mx-auto flex w-full max-w-4xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-4">
          <Link
            href="#hero"
            className={`shrink-0 font-mono text-sm font-medium tracking-tight text-foreground ${linkFocus}`}
          >
            {repoName.split("/")[0]}
            <span className="text-muted-foreground">/</span>
            portfolio
          </Link>

          <p className="hidden min-w-0 items-center gap-1.5 whitespace-nowrap font-mono text-xs text-muted-foreground lg:flex">
            <span>main</span>
            {active && (
              <>
                <span aria-hidden="true">&gt;</span>
                <span aria-hidden="true">
                  <TextSwap text={active.hash} />
                </span>
                <TextSwap text={active.title} className="text-status-ink" />
              </>
            )}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <ul className="hidden items-center gap-4 md:flex">
            {navSections.map((section) => {
              const isActive = section.id === activeId;
              return (
                <li key={section.id}>
                  <Link
                    href={`#${section.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`font-mono text-xs lowercase transition-colors hover:text-foreground ${linkFocus} ${activeCue} ${
                      isActive ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {section.title}
                  </Link>
                </li>
              );
            })}
          </ul>

          <ThemeToggle />

          <Button
            variant="outline"
            size="icon-lg"
            className="text-muted-foreground hover:text-foreground md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <span
              className="t-icon-swap size-4"
              data-state={mobileOpen ? "b" : "a"}
            >
              <span
                className={cn(
                  "t-icon inline-flex items-center justify-center",
                  mobileOpen && "pointer-events-none",
                )}
                data-icon="a"
                aria-hidden="true"
              >
                <UnorderedListIcon size={16} />
              </span>
              <span
                className={cn(
                  "t-icon inline-flex items-center justify-center",
                  !mobileOpen && "pointer-events-none",
                )}
                data-icon="b"
                aria-hidden="true"
              >
                <XIcon size={16} />
              </span>
            </span>
          </Button>
        </div>
      </nav>

      <div
        className="t-acc md:hidden"
        data-open={mobileOpen ? "true" : "false"}
      >
        <div className="t-acc-panel">
          <div className="t-acc-panel-inner" inert={!mobileOpen}>
            <div className="border-t border-border bg-background">
              <p className="px-4 pt-3 font-mono text-xs text-muted-foreground">
                <span>main</span>
                {active && (
                  <>
                    <span aria-hidden="true"> &gt; </span>
                    <TextSwap text={active.title} className="text-status-ink" />
                  </>
                )}
              </p>
              <ul className="flex flex-col gap-1 px-4 py-3 font-mono">
                {navSections.map((section) => (
                  <li key={section.id}>
                    <Link
                      href={`#${section.id}`}
                      onClick={() => setMobileOpen(false)}
                      aria-current={
                        section.id === activeId ? "true" : undefined
                      }
                      className={`flex items-center gap-3 py-2 text-sm lowercase transition-colors hover:text-foreground ${linkFocus} ${activeCue} ${
                        section.id === activeId
                          ? "text-status-ink"
                          : "text-muted-foreground"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="w-16 text-xs text-muted-foreground"
                      >
                        {section.hash}
                      </span>
                      {section.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
