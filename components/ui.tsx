/* Small server components shared by every page. */
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import logoFull from "@/public/brand/logo-full.png";
import logoMark from "@/public/brand/logo-mark.png";
import logoWordmark from "@/public/brand/logo-wordmark.png";

/** Stagger for scroll-reveal animations, e.g. style={delay(0.1)}: starts that card's fade a little later. */
export const delay = (s: number) => ({ "--reveal-shift": `${Math.round(s * 150)}%` }) as CSSProperties;
import { SCREENS, SITE, isPlaceholder, type ScreenKey } from "@/lib/site";

export type IconName =
  | "scan" | "ruler" | "catalog" | "sparkle" | "calculator" | "file" | "dashboard" | "lock"
  | "store" | "pencil" | "wrench" | "briefcase" | "check" | "check-circle" | "arrow-right"
  | "arrow-left" | "mail" | "shield" | "trash" | "menu" | "close" | "phone" | "clock" | "info"
  | "eye-off" | "ban" | "user" | "bell" | "search" | "layers" | "key";

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg className={className} aria-hidden="true" focusable="false">
      <use href={`/icons.svg#${name}`} />
    </svg>
  );
}

/** A config value; highlighted while it is still a [CONFIRM] placeholder. */
export function Cfg({ value }: { value: string }) {
  return isPlaceholder(value) ? <mark className="confirm">{value}</mark> : <>{value}</>;
}

/** An inline note for the owner: something in the legal text that must be confirmed. */
export function Confirm({ children }: { children: ReactNode }) {
  return <mark className="confirm">[CONFIRM: {children}]</mark>;
}

export function Mail({ email = SITE.contactEmail, subject }: { email?: string; subject?: string }) {
  const href = `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
  return <a href={href}>{email}</a>;
}

export function Path({ steps }: { steps: string[] }) {
  return (
    <span className="path">
      {steps.map((s, i) => (
        <span key={s} style={{ display: "contents" }}>
          {i > 0 && "→"}
          <span>{s}</span>
        </span>
      ))}
    </span>
  );
}

export function Screen({ k, alt = "", className, lazy = true }: { k: ScreenKey; alt?: string; className?: string; lazy?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- placeholder SVG screens; swap for real screenshots
    <img src={SCREENS[k]} alt={alt} width={390} height={844} className={className} loading={lazy ? "lazy" : undefined} decoding="async" data-screen={k} />
  );
}

export function Phone({ k, alt }: { k: ScreenKey; alt: string }) {
  return (
    <div className="phone">
      <div className="phone__screen">
        <Screen k={k} alt={alt} className="is-active" />
      </div>
      <div className="phone__glare" />
    </div>
  );
}

export function AppStoreButton({ light = false }: { light?: boolean }) {
  const cls = `btn btn--primary appstore-btn${light ? " btn--light" : ""}`;
  const inner = (small: string) => (
    <>
      <Icon name="phone" />
      <span className="appstore-btn__text">
        <small>{small}</small>
        <span className="appstore-btn__label">App Store</span>
      </span>
    </>
  );
  if (SITE.appStoreUrl) {
    return (
      <a className={cls} href={SITE.appStoreUrl} rel="noopener">
        {inner("Download on the")}
      </a>
    );
  }
  return (
    <span className={cls} aria-disabled="true">
      {inner("Coming soon to the")}
    </span>
  );
}

/** Header logo: the "SN" cabinet mark plus the SnapNDesign wordmark (from the app's logo). */
export function BrandInner() {
  return (
    <>
      <Image className="brand__mark" src={logoMark} alt="" priority sizes="42px" />
      <Image className="brand__wordmark" src={logoWordmark} alt="SnapNDesign" priority sizes="150px" />
    </>
  );
}

/** Footer logo: the full stacked logo with the tagline. */
export function BrandFull() {
  return <Image className="brand__full" src={logoFull} alt="SnapNDesign: Snap it. Design it. Price it." sizes="220px" />;
}

export function PageHero({ eyebrow, title, lead, children, visual }: { eyebrow: string; title: string; lead: string; children?: ReactNode; visual?: ReactNode }) {
  const copy = (
    <div>
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
      {children}
    </div>
  );
  return (
    <section className="page-hero">
      <div className={`container${visual ? " page-hero__grid" : ""}`}>
        {copy}
        {visual}
      </div>
    </section>
  );
}

export function Faq({ q, children, id }: { q: string; children: ReactNode; id?: string }) {
  return (
    <details id={id}>
      <summary>{q}</summary>
      <div className="faq__answer">{children}</div>
    </details>
  );
}
