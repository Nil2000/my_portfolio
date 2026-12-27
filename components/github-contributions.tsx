"use client";

import Link from "next/link";
import GithubIcon from "@/components/ui/github-icon";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import Reveal from "@/components/reveal";
import SectionHeader from "@/components/section-header";
import TravelingTooltip from "@/components/traveling-tooltip";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { ContributionDay, ContributionsData } from "@/lib/github";
import {
  iconHoverAllowed,
  type AnimatedIconHandle,
} from "@/components/ui/types";
import { DURATION, EASE_SMOOTH_OUT, STAGGER } from "@/lib/motion";
import { linkFocus } from "@/lib/utils";

const LEVEL_LABELS = [
  "No contributions",
  "1–3 contributions",
  "4–6 contributions",
  "7–9 contributions",
  "10+ contributions",
] as const;

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const LEVEL_COLORS = [
  "bg-status/10",
  "bg-status/30",
  "bg-status/50",
  "bg-status/75",
  "bg-status",
];

// Cell styles live on the grid, so 365 cells don't each repeat them in the HTML.
const CELL_STYLES =
  "[&_i]:block [&_i]:aspect-square [&_i]:w-full [&_i]:rounded-[2px] [&_i[data-level]]:transition-colors [&_i[data-level]:hover]:ring-1 [&_i[data-level]:hover]:ring-status-ink [&_i[data-level='0']]:bg-status/10 [&_i[data-level='1']]:bg-status/30 [&_i[data-level='2']]:bg-status/50 [&_i[data-level='3']]:bg-status/75 [&_i[data-level='4']]:bg-status";

function formatContributionLabel(day: ContributionDay): string {
  // ponytail: date-only strings parse as UTC; pin local midnight to avoid day shift
  const date = new Date(`${day.date}T00:00:00`);
  const formatted = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  if (day.count === 0) return `No contributions on ${formatted}`;
  return `${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatted}`;
}

function toLocalDate(dateString: string) {
  const date = new Date(dateString);
  return new Date(date.getTime() + date.getTimezoneOffset() * 60000);
}

function buildWeeks(contributions: ContributionDay[]) {
  const weeks: (ContributionDay | null)[][] = [];
  let currentWeek: (ContributionDay | null)[] = [];
  const firstDayOfWeek = toLocalDate(contributions[0].date).getDay();

  for (let i = 0; i < firstDayOfWeek; i++) {
    currentWeek.push(null);
  }

  contributions.forEach((day) => {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push(currentWeek);
  }

  const months: { label: string; index: number }[] = [];
  let currentMonth = -1;
  weeks.forEach((week, weekIndex) => {
    const firstValidDay = week.find((day) => day !== null);
    if (!firstValidDay) return;
    const month = toLocalDate(firstValidDay.date).getMonth();
    if (month !== currentMonth) {
      currentMonth = month;
      months.push({ label: monthNames[month], index: weekIndex });
    }
  });

  return { weeks, months };
}

function ProfileLink() {
  const iconRef = useRef<AnimatedIconHandle>(null);
  const reduceMotion = useReducedMotion();

  return (
    <Link
      href="https://github.com/nil2000"
      target="_blank"
      rel="noopener noreferrer"
      // The whole link plays the icon, not just the 16px glyph.
      onPointerEnter={() => {
        if (!reduceMotion && iconHoverAllowed())
          iconRef.current?.startAnimation();
      }}
      onPointerLeave={() => iconRef.current?.stopAnimation()}
      className={`inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground ${linkFocus}`}
    >
      <GithubIcon ref={iconRef} size={16} className="pointer-events-none" />
      github.com/nil2000
    </Link>
  );
}

export default function GithubContributions({
  data,
}: {
  data: ContributionsData | null;
}) {
  const reduceMotion = useReducedMotion();
  const scrollerRef = useRef<HTMLDivElement>(null);
  // One tooltip, anchored over whichever cell the pointer is on.
  const [hovered, setHovered] = useState<{
    day: ContributionDay;
    left: number;
    top: number;
    size: number;
  } | null>(null);
  const hasData = Boolean(data?.contributions?.length);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    // Layout can settle a frame later; scroll only when the row actually overflows.
    const scrollToLatest = () => {
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      const rtl = getComputedStyle(el).direction === "rtl";
      // ponytail: Chromium RTL scrollLeft is negative. If the latest week
      // stays offscreen, the engine uses a non-negative value (Firefox).
      el.scrollLeft = rtl ? -max : max;
      const last = el.querySelector(".flex.w-full")?.lastElementChild;
      if (!rtl || !last) return;
      const edge = el.getBoundingClientRect();
      const box = last.getBoundingClientRect();
      const visible = box.right > edge.left && box.left < edge.right;
      if (!visible) el.scrollLeft = max;
    };
    scrollToLatest();
    const frame = requestAnimationFrame(scrollToLatest);
    return () => cancelAnimationFrame(frame);
  }, [hasData]);

  if (!data || !hasData) {
    return (
      <section id="contributions" className="w-full">
        <SectionHeader title="GitHub activity" />
        <ProfileLink />
      </section>
    );
  }

  const { weeks, months } = buildWeeks(data.contributions);

  const showTooltip = (event: PointerEvent<HTMLDivElement>) => {
    const cell = event.target as HTMLElement;
    const day = weeks[Number(cell.dataset.week)]?.[Number(cell.dataset.day)];
    if (event.pointerType === "touch" || !day) return setHovered(null);
    setHovered({
      day,
      left: cell.offsetLeft,
      top: cell.offsetTop,
      size: cell.offsetWidth,
    });
  };

  return (
    <section id="contributions" className="w-full">
      <SectionHeader title="GitHub activity" />

      <Reveal step={1} className="mb-5 -mt-2">
        <p className="text-sm text-muted-foreground tabular-nums">
          {data.total.lastYear.toLocaleString("en-US")} contributions in the
          last year
        </p>
      </Reveal>

      <Reveal step={2} className="w-full">
        <div
          ref={scrollerRef}
          className="max-sm:overflow-x-auto max-sm:overscroll-x-contain sm:overflow-x-clip"
        >
          <div className="max-sm:min-w-160">
            <div className="relative mb-1 h-4" aria-hidden="true">
              {months.map((month) => (
                <span
                  key={`${month.label}-${month.index}`}
                  className="absolute top-0 text-[11px] text-muted-foreground"
                  style={{
                    insetInlineStart: `${(month.index / weeks.length) * 100}%`,
                  }}
                >
                  {month.label}
                </span>
              ))}
            </div>
            {/* aria-hidden: decorative heatmap; accessible summary is the count above and the GitHub link below */}
            <motion.div
              initial="hidden"
              whileInView="shown"
              viewport={{ once: true }}
              className={`relative flex w-full gap-0.75 ${CELL_STYLES}`}
              aria-hidden="true"
              onPointerOver={showTooltip}
              onPointerLeave={() => setHovered(null)}
            >
              {weeks.map((week, weekIndex) => (
                <motion.div
                  key={weekIndex}
                  data-reveal
                  variants={{
                    hidden: { opacity: 0 },
                    shown: {
                      opacity: 1,
                      transition: {
                        duration: DURATION.reveal,
                        ease: EASE_SMOOTH_OUT,
                        // The year fills in left to right, after its container.
                        delay: reduceMotion
                          ? 0
                          : 2 * STAGGER + weekIndex * 0.01,
                      },
                    },
                  }}
                  className="flex min-w-0 flex-1 flex-col gap-0.75"
                >
                  {week.map((day, dayIndex) =>
                    day ? (
                      <i
                        key={day.date}
                        data-week={weekIndex}
                        data-day={dayIndex}
                        data-level={day.level}
                      />
                    ) : (
                      <i key={`empty-${dayIndex}`} />
                    ),
                  )}
                </motion.div>
              ))}
              {hovered && (
                <Tooltip key={hovered.day.date} open>
                  <TooltipTrigger asChild>
                    <span
                      className="pointer-events-none absolute"
                      style={{
                        left: hovered.left,
                        top: hovered.top,
                        width: hovered.size,
                        height: hovered.size,
                      }}
                    />
                  </TooltipTrigger>
                  <TooltipContent side="top" sideOffset={4}>
                    {formatContributionLabel(hovered.day)}
                  </TooltipContent>
                </Tooltip>
              )}
            </motion.div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <ProfileLink />
          <div className="flex items-center gap-2" aria-hidden="true">
            <span>less</span>
            <TravelingTooltip id="contrib-legend-tip" className="gap-1">
              {[0, 1, 2, 3, 4].map((level) => (
                <div
                  key={level}
                  tabIndex={0}
                  data-tooltip={LEVEL_LABELS[level]}
                  className={`t-tt-trigger h-3 w-3 rounded-[2px] ${LEVEL_COLORS[level]}`}
                />
              ))}
            </TravelingTooltip>
            <span>more</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
