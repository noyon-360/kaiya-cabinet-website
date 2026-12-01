"use client";

/* Site-wide progressive enhancement. Renders nothing.
   - Marks <html> as hydrated (see the safety-net script in app/layout.tsx).
   - Hover tilt on .tilt cards, using event delegation so it also works for
     content that streams in after this component mounts.
   Scroll-reveal is pure CSS (see .reveal in app/globals.css). */
import { useEffect } from "react";

export default function SiteEffects() {
  useEffect(() => {
    document.documentElement.classList.add("js", "hydrated");

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduce || !fine) return;

    let current: HTMLElement | null = null;
    const reset = () => {
      if (current) current.style.transform = "";
      current = null;
    };
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.<HTMLElement>(".tilt") ?? null;
      if (card !== current) reset();
      if (!card) return;
      current = card;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(800px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", reset);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", reset);
      reset();
    };
  }, []);

  return null;
}
