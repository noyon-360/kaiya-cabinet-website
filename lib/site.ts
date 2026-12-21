/* =====================================================================
   SnapNDesign website: EDIT ME FIRST
   ---------------------------------------------------------------------
   Every business detail on the site comes from this file. Change a value,
   then rebuild and restart (npm run build && pm2 restart snapndesign).

   Any value that starts with "[CONFIRM" is shown highlighted in yellow on
   the page so you can't miss it. Replace all of them before you publish.
   (Other [CONFIRM] notes that are specific to one sentence of the legal
   text live in app/privacy, app/terms, app/delete-account and app/support.)
   ===================================================================== */

export const SITE = {
  /* ---- Domain (used for canonical URLs, Open Graph, sitemap) ---- */
  url: "https://snapndesign.example", // your domain, no trailing slash

  /* ---- Brand ---- */
  appName: "SnapNDesign",
  // Logo files live in public/brand/ (cropped from the app's app_logo.png):
  // logo-mark.png (header icon), logo-wordmark.png (header name), logo-full.png (footer).

  /* ---- Company and contact ---- */
  // SnapNDesign is a personal project published by an individual developer, not a company.
  // Optional: your name exactly as it appears as the "Seller" on your App Store listing.
  // While it's empty, the site says "the independent developer of SnapNDesign".
  developerName: "",
  // The one email address used everywhere: support, privacy requests and account deletion.
  contactEmail: "jakebruni@icloud.com",
  supportResponseTime: "[CONFIRM: e.g. within 2 business days]",

  /* ---- App Store ---- */
  // Leave empty ("") to show "Coming soon" on every download button.
  // Paste the real link when the app is live, e.g.
  // "https://apps.apple.com/app/snapndesign/id1234567890"
  appStoreUrl: "https://apps.apple.com/app/snap-n-design/id6838394358",
  // Numeric App Store ID. When set, iOS Safari shows the Smart App Banner.
  appStoreId: "6838394358",

  /* ---- Legal dates and law ---- */
  policyEffectiveDate: "2 December 2026",
  policyLastUpdated: "2 December 2026",
  termsEffectiveDate: "2 December 2026",
  governingLaw: "[CONFIRM: country / state whose law governs these terms]",

  /* ---- Support form ---- */
  // Empty: the form opens the visitor's email app with the message filled in
  // (mailto). To receive posts instead, put a form endpoint URL here and update
  // the Privacy Policy section "This website" to name that provider.
  contactFormAction: "",

  /* ---- Company registration (app/register) ---- */
  // Backend API base URL, ending in /api/v1
  apiUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api/v1",
  // Admin dashboard where company admins sign in and add their staff
  dashboardUrl: process.env.NEXT_PUBLIC_DASHBOARD_URL || "http://localhost:3000",

  copyrightYear: "2026",
};

/* ---- App screenshots ----------------------------------------------
   Files live in public/screens/. Replace the placeholders with real
   screenshots (PNG/JPG/WebP, portrait, ~1170 x 2532 px) and update the
   paths here.                                                          */
export const SCREENS = {
  signIn: "/screens/01-sign-in.svg",
  newJob: "/screens/02-new-job.svg",
  roomScan: "/screens/03-room-scan.svg",
  measurements: "/screens/04-measurements.svg",
  catalog: "/screens/05-catalog.svg",
  aiLayout: "/screens/06-ai-layout.svg",
  estimate: "/screens/07-estimate.svg",
  proposal: "/screens/08-proposal.svg",
  dashboard: "/screens/09-dashboard.svg",
  jobs: "/screens/10-jobs.svg",
} as const;

export type ScreenKey = keyof typeof SCREENS;

/** Who publishes the app, for the legal pages. */
export const PUBLISHER = SITE.developerName
  ? `${SITE.developerName}, the independent developer of SnapNDesign`
  : "the independent developer of SnapNDesign";
/** Copyright holder and contact name. */
export const OWNER = SITE.developerName || "SnapNDesign";

export const isPlaceholder = (v: string) => v.startsWith("[CONFIRM");
