"use client";

/* A 3D stage. Shows `fallback` first, then upgrades to the Three.js scene
   once the stage is on screen, if WebGL works and reduced motion is off.
   three.js is code-split: visitors who never see a stage never download it. */
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { SceneName } from "@/lib/three/scenes";

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl")));
  } catch {
    return false;
  }
}

export default function Scene3D({ scene, fallback, tag, className = "" }: { scene: SceneName; fallback: ReactNode; tag?: string; className?: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !hasWebGL()) return;

    let dispose: (() => void) | undefined;
    let cancelled = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        Promise.all([import("@/lib/three/mount"), import("@/lib/three/scenes")])
          .then(([{ mountScene }, { SCENES }]) => {
            if (cancelled) return;
            dispose = mountScene(el, SCENES[scene], () => setReady(true), () => setReady(false));
          })
          .catch((err) => {
            // keep the fallback image
            console.warn("3D scene unavailable, showing the static image", err);
          });
      },
      { rootMargin: "150px" }
    );
    io.observe(el);
    return () => {
      cancelled = true;
      io.disconnect();
      dispose?.();
    };
  }, [scene]);

  return (
    <div className={`hero-stage ${className}${ready ? " is-3d" : ""}`} ref={stage}>
      <div className="hero-fallback">{fallback}</div>
      {tag && (
        <span className="hero-stage__tag" aria-hidden="true">
          <i />
          {tag}
        </span>
      )}
      <span className="hero-stage__hint" aria-hidden="true">
        Drag to rotate
      </span>
    </div>
  );
}
