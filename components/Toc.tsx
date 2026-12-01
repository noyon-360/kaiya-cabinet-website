"use client";

/* Table of contents for the legal pages. Highlights the section being read.
   Lives inside the page, so it mounts together with the headings it watches. */
import { useEffect, useState } from "react";

export default function Toc({ items }: { items: [string, string][] }) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setCurrent(en.target.id);
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    items.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  return (
    <nav className="toc" aria-labelledby="toc-title">
      <h2 id="toc-title">Contents</h2>
      <ol>
        {items.map(([id, label]) => (
          <li key={id}>
            <a href={`#${id}`} className={current === id ? "is-current" : undefined} aria-current={current === id ? "location" : undefined}>
              {label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
