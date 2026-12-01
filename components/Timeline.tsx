"use client";

/* Vertical timeline of the 8 steps with a sticky, tilting phone whose
   screen follows the step currently in the middle of the viewport. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SCREENS, type ScreenKey } from "@/lib/site";

export type Step = { screen: ScreenKey; title: string; body: ReactNode };

export default function Timeline({ steps }: { steps: Step[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const items = Array.from(list.querySelectorAll<HTMLElement>(".timeline__step"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = -1;
    let wiggle: ReturnType<typeof setTimeout> | undefined;
    let ticking = false;
    const update = () => {
      ticking = false;
      const mid = window.innerHeight * 0.5;
      let idx = 0;
      items.forEach((s, n) => {
        if (s.getBoundingClientRect().top < mid) idx = n;
      });
      if (idx !== current) {
        // A small tilt "wiggle" when the screen changes (not on first paint).
        const phone = phoneRef.current;
        if (current !== -1 && phone && !reduce) {
          phone.classList.add("is-switching");
          clearTimeout(wiggle);
          wiggle = setTimeout(() => phone.classList.remove("is-switching"), 380);
        }
        current = idx;
        setActive(idx);
      }
      const r = list.getBoundingClientRect();
      list.style.setProperty("--progress", Math.max(0, Math.min(1, (mid - r.top) / r.height)).toFixed(3));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      clearTimeout(wiggle);
    };
  }, []);

  return (
    <div className="steps-layout">
      <ol className="timeline" ref={listRef}>
        {steps.map((s, i) => (
          <li key={s.title} className={`timeline__step${i === active ? " is-active" : ""}${i < active ? " is-done" : ""}`}>
            <span className="timeline__num">{i + 1}</span>
            <div className="timeline__body">
              <h3>{s.title}</h3>
              {s.body}
            </div>
          </li>
        ))}
      </ol>
      <div className="phone-col">
        <div className="phone-sticky">
          <div className="phone-col">
            <div className="phone" ref={phoneRef} aria-hidden="true">
              <div className="phone__screen">
                {steps.map((s, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={s.screen} src={SCREENS[s.screen]} alt="" width={390} height={844} decoding="async" className={i === active ? "is-active" : undefined} />
                ))}
              </div>
              <div className="phone__glare" />
            </div>
            <p className="phone-caption" aria-live="polite">
              Step {active + 1}: {steps[active].title}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
