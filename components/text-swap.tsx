"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

function swapDuration() {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(
    "--text-swap-dur",
  );
  const ms = parseFloat(raw);
  return Number.isFinite(ms) ? ms : 200;
}

export default function TextSwap({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const shownRef = useRef(text);
  const pending = useRef(text);
  const timer = useRef(0);
  const [shown, setShown] = useState(text);

  useEffect(() => {
    const el = ref.current;
    if (reduceMotion) {
      if (timer.current) {
        window.clearTimeout(timer.current);
        timer.current = 0;
      }
      el?.classList.remove("is-exit", "is-enter-start");
      shownRef.current = text;
      const id = window.setTimeout(() => setShown(text), 0);
      return () => window.clearTimeout(id);
    }
    if (!el) return;
    pending.current = text;
    if (text === shownRef.current) {
      if (timer.current) {
        window.clearTimeout(timer.current);
        timer.current = 0;
        el.classList.remove("is-exit", "is-enter-start");
      }
      const id = window.setTimeout(() => setShown(text), 0);
      return () => window.clearTimeout(id);
    }
    // ponytail: one in-flight exit; a later label lands when that exit finishes
    if (timer.current) return;
    el.classList.add("is-exit");
    const dur = swapDuration();
    timer.current = window.setTimeout(() => {
      timer.current = 0;
      const next = pending.current;
      shownRef.current = next;
      const node = ref.current;
      if (!node) return;
      flushSync(() => setShown(next));
      node.classList.remove("is-exit");
      node.classList.add("is-enter-start");
      void node.offsetHeight;
      node.classList.remove("is-enter-start");
    }, dur);
  }, [text, reduceMotion]);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  return (
    <span ref={ref} className={cn("t-text-swap", className)}>
      {reduceMotion ? text : shown}
    </span>
  );
}
