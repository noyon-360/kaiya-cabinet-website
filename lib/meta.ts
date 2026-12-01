import type { Metadata } from "next";

/** Full per-page metadata. Built in one place because Next.js replaces nested
    objects such as openGraph instead of merging them with the layout's. */
export function pageMeta({ title, description, path, absoluteTitle = false }: { title: string; description: string; path: string; absoluteTitle?: boolean }): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | SnapNDesign`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "SnapNDesign",
      title: fullTitle,
      description,
      url: path,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SnapNDesign logo: Snap it. Design it. Price it. Beside an illustration of a measured kitchen." }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/og-image.png"] },
  };
}
