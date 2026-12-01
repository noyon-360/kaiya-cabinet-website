import type { Metadata, Viewport } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SiteEffects from "@/components/SiteEffects";
import { SITE } from "@/lib/site";
import "./globals.css";

// Self-hosted by next/font at build time: visitors' browsers never contact Google.
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-dm-sans", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["600"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "SnapNDesign", template: "%s | SnapNDesign" },
  applicationName: "SnapNDesign",
  formatDetection: { telephone: false },
  // iOS Smart App Banner: appears once SITE.appStoreId is set in lib/site.ts.
  ...(SITE.appStoreId ? { itunes: { appId: SITE.appStoreId } } : {}),
};

export const viewport: Viewport = {
  themeColor: "#F9F4F0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`} suppressHydrationWarning>
      <head>
        {/* "js" lets CSS hide scroll-reveal content and collapse the mobile menu.
            Safety net: if React hasn't started within 3 s (scripts blocked or failed),
            remove "js" again so every section and the full menu stay visible. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'var d=document.documentElement;d.classList.add("js");setTimeout(function(){if(!d.classList.contains("hydrated"))d.classList.remove("js")},3000);',
          }}
        />
      </head>
      <body>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <SiteEffects />
      </body>
    </html>
  );
}
