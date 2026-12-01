import Link from "next/link";
import Scene3D from "@/components/Scene3D";
import Timeline, { type Step } from "@/components/Timeline";
import { AppStoreButton, Icon, PageHero, Phone, Screen, delay } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "How it works",
  description:
    "The SnapNDesign workflow in eight steps: sign in, create a job, scan or measure the room, confirm measurements, choose cabinets, get an AI-assisted layout, save the estimate and download a PDF proposal.",
  path: "/how-it-works",
});

// On phones the sticky mockup is hidden, so each step shows its own thumbnail.
const thumb = (k: Step["screen"], alt: string) => <Screen k={k} alt={alt} className="timeline__thumb" />;

const STEPS: Step[] = [
  { screen: "signIn", title: "Sign up or log in", body: <><p>Create an account with your email and a password, then verify your email with a one-time code we send you. Forgot your password? Request a reset code from the login screen.</p>{thumb("signIn", "Sign-in screen with email, password and a one-time code")}</> },
  { screen: "newJob", title: "Create a job", body: <><p>Start a job for the visit: the date, customer name, property address, phone number, email and any notes. Every scan, design and estimate is saved to this job.</p>{thumb("newJob", "New job form")}</> },
  {
    screen: "roomScan",
    title: "Capture the room",
    body: (
      <>
        <p>On a LiDAR iPhone or iPad with iOS 16 or later, scan the room with Apple RoomPlan. On other supported devices, measure with AR. Walls, doors, windows and sinks are detected.</p>
        <div className="tag-row"><span className="tag">LiDAR scan: iOS 16+, LiDAR device</span><span className="tag">AR measure: other supported devices</span></div>
        {thumb("roomScan", "Room scan in progress")}
      </>
    ),
  },
  { screen: "measurements", title: "Confirm measurements", body: <><p>Review the width, depth and height. Fix anything that looks off before you start designing; the layout is built from these numbers.</p>{thumb("measurements", "Measurement confirmation screen")}</> },
  { screen: "catalog", title: "Select products", body: <><p>Search the catalog and filter by Base, Wall, Tall and Island cabinets. Open product details and add the units you need to the job.</p>{thumb("catalog", "Product catalog")}</> },
  { screen: "aiLayout", title: "Get an AI-assisted layout", body: <><p>AI suggests where each cabinet goes. The software then places the units to your exact measurements and checks the result. Treat it as a strong first draft: a professional should check it before ordering or installing.</p>{thumb("aiLayout", "AI-assisted layout")}</> },
  { screen: "estimate", title: "Save the design and estimate", body: <><p>Save the design, then add the installation charge, delivery charge and tax rate. The estimate shows itemised totals.</p>{thumb("estimate", "Estimate screen")}</> },
  { screen: "proposal", title: "Generate and download the proposal", body: <><p>Create a PDF proposal for the customer and download it, ready to share. Track the job from New through In Progress and Proposal Sent to Completed.</p>{thumb("proposal", "PDF proposal screen")}</> },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="From first visit to proposal in eight steps"
        lead="SnapNDesign follows the order of a real site visit. Here's what happens at each step and what you'll see on screen."
        visual={<Scene3D scene="scan" className="hero-stage--page" tag="Walls · Window · Door · Sink detected" fallback={<Phone k="roomScan" alt="Room scan with detected walls, a window, a door and a sink" />} />}
      />

      <section className="section">
        <div className="container">
          <Timeline steps={STEPS} />
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="tips-title">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Good to know</span>
            <h2 id="tips-title">Before your first visit</h2>
          </div>
          <div className="grid grid--3">
            <article className="card reveal"><div className="card__icon"><Icon name="phone" /></div><h3>Check your device</h3><p>The app needs iOS 15 or later. For LiDAR scanning you need iOS 16 or later and a LiDAR-equipped iPhone or iPad; otherwise you&apos;ll use AR measure.</p></article>
            <article className="card reveal" style={delay(0.05)}><div className="card__icon"><Icon name="shield" /></div><h3>Allow the camera</h3><p>Scanning and AR measuring use the camera. iOS will ask for permission the first time; you can change it later in iOS Settings.</p></article>
            <article className="card reveal" style={delay(0.1)}><div className="card__icon"><Icon name="sparkle" /></div><h3>Always review the layout</h3><p>AI layouts are suggestions. Check every design professionally before anything is manufactured or installed.</p></article>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="cta-title">
        <div className="container">
          <div className="cta-band reveal">
            <div>
              <h2 id="cta-title">Ready for your next visit?</h2>
              <p>Questions about devices, accounts or proposals? The Support page has answers.</p>
            </div>
            <div className="btn-row">
              <AppStoreButton light />
              <Link className="btn btn--ghost-light" href="/support">Support</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
