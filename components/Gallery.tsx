"use client";

import { useRef, type ReactNode } from "react";
import { Icon } from "@/components/ui";

export default function Gallery({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <>
      <div className="gallery-controls">
        <button className="icon-btn" type="button" aria-label="Scroll screens left" onClick={() => scroll(-1)}>
          <Icon name="arrow-left" />
        </button>
        <button className="icon-btn" type="button" aria-label="Scroll screens right" onClick={() => scroll(1)}>
          <Icon name="arrow-right" />
        </button>
      </div>
      <div className="gallery" ref={track} tabIndex={0} role="region" aria-label="App screens, scrollable">
        {children}
      </div>
    </>
  );
}
