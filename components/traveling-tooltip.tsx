"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { cn } from "@/lib/utils";

export default function TravelingTooltip({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: ReactNode;
}) {
  const groupRef = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [label, setLabel] = useState("");
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const group = groupRef.current;
    const tip = tipRef.current;
    const text = textRef.current;
    if (!group || !tip || !text) return;
    const groupEl: HTMLElement = group;
    const tipEl: HTMLElement = tip;
    const textEl: HTMLElement = text;

    const triggers = [...groupEl.querySelectorAll<HTMLElement>(".t-tt-trigger")];

    function hide() {
      tipEl.setAttribute("data-show", "false");
      tipEl.setAttribute("aria-hidden", "true");
      setShown(false);
    }

    function place(trigger: HTMLElement) {
      const showing = tipEl.getAttribute("data-show") === "true";
      const next = trigger.getAttribute("data-tooltip") || "";
      flushSync(() => setLabel(next));
      const cs = getComputedStyle(tipEl);
      const width = Math.ceil(
        textEl.scrollWidth +
          parseFloat(cs.paddingLeft) +
          parseFloat(cs.paddingRight),
      );
      const g = groupEl.getBoundingClientRect();
      const r = trigger.getBoundingClientRect();
      const rawX = r.left - g.left + r.width / 2 - width / 2;
      const minX = 8 - g.left;
      const maxX = window.innerWidth - 8 - g.left - width;
      const x = Math.min(Math.max(rawX, minX), Math.max(minX, maxX));
      if (!showing) {
        tipEl.style.transition = "none";
        tipEl.style.width = `${width}px`;
        tipEl.style.setProperty("--tt-x", `${x}px`);
        void tipEl.offsetWidth;
        tipEl.style.transition = "";
      } else {
        tipEl.style.width = `${width}px`;
        tipEl.style.setProperty("--tt-x", `${x}px`);
      }
      tipEl.setAttribute("data-show", "true");
      tipEl.setAttribute("aria-hidden", "false");
      setShown(true);
    }

    const cleanups: Array<() => void> = [];
    for (const trigger of triggers) {
      const onEnter = () => place(trigger);
      const onFocus = () => place(trigger);
      const onBlur = () => hide();
      trigger.addEventListener("pointerenter", onEnter);
      trigger.addEventListener("focus", onFocus);
      trigger.addEventListener("blur", onBlur);
      cleanups.push(() => {
        trigger.removeEventListener("pointerenter", onEnter);
        trigger.removeEventListener("focus", onFocus);
        trigger.removeEventListener("blur", onBlur);
      });
    }
    groupEl.addEventListener("pointerleave", hide);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") hide();
    };
    groupEl.addEventListener("keydown", onKey);

    return () => {
      for (const cleanup of cleanups) cleanup();
      groupEl.removeEventListener("pointerleave", hide);
      groupEl.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div ref={groupRef} className={cn("t-tt-group", className)}>
      {children}
      <span
        ref={tipRef}
        className="t-tt z-50 text-xs font-sans"
        id={id}
        role="tooltip"
        aria-hidden={!shown}
        data-show={shown ? "true" : "false"}
      >
        <span ref={textRef} className="t-tt-text">
          {label}
        </span>
      </span>
    </div>
  );
}
