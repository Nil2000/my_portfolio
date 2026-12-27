"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { NumberTicker } from "@/components/ui/number-ticker";
import { DURATION, EASE_SMOOTH_OUT } from "@/lib/motion";

let visit: Promise<{ count: number | null }> | null = null;

function recordVisit() {
  visit ??= fetch("/api/visitors", { method: "POST" })
    .then(async (res) => {
      if (!res.ok) throw new Error("visit failed");
      return res.json() as Promise<{ count: number | null }>;
    })
    .catch((error: unknown) => {
      visit = null;
      throw error;
    });
  return visit;
}

export default function VisitorCount() {
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState<number | null>(null);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    let cancelled = false;
    recordVisit()
      .then((data) => {
        if (cancelled) return;
        if (typeof data.count === "number") setCount(data.count);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setSettled(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (settled && count === null) return null;

  return (
    <p className="text-xs text-muted-foreground">
      {count !== null && (
        <span className="sr-only">
          {count.toLocaleString("en-US")} visitors
        </span>
      )}
      <span aria-hidden="true" className="inline-flex items-center gap-2">
        {count === null ? (
          <span className="inline-block h-4 w-16 motion-safe:animate-pulse rounded-sm bg-muted" />
        ) : (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: DURATION.fast, ease: EASE_SMOOTH_OUT }}
            className="inline-flex items-center gap-2"
          >
            {reduceMotion ? (
              <span className="tabular-nums text-foreground">
                {count.toLocaleString("en-US")}
              </span>
            ) : (
              <NumberTicker
                value={count}
                startValue={Math.max(0, count - 24)}
                className="text-xs text-foreground tabular-nums tracking-normal dark:text-foreground"
              />
            )}
            <span>visitors</span>
          </motion.span>
        )}
      </span>
    </p>
  );
}
