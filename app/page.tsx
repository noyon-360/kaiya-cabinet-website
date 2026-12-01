import Link from "next/link";
import Gallery from "@/components/Gallery";
import Scene3D from "@/components/Scene3D";
import Timeline, { type Step } from "@/components/Timeline";
import { AppStoreButton, Faq, Icon, Screen, delay, type IconName } from "@/components/ui";
import { pageMeta } from "@/lib/meta";
import { SITE, type ScreenKey } from "@/lib/site";

export const metadata = pageMeta({
  title: "SnapNDesign: measure, design and quote kitchen cabinets in one visit",
  absoluteTitle: true,
  description:
    "SnapNDesign is an iOS app for cabinet businesses. Scan or measure the kitchen, choose cabinets, get an AI-assisted layout, price the job and download a PDF proposal on site.",
  path: "/",
});

const STEPS: Step[] = [
  { screen: "signIn", title: "Sign in", body: <p>Sign up or log in with email and password. New accounts confirm their email with a one-time code, and you can reset a forgotten password.</p> },
  { screen: "newJob", title: "Create a job", body: <p>Add the date, customer name, property address, phone, email and any notes.</p> },
  { screen: "roomScan", title: "Capture the room", body: <p>Scan with LiDAR using Apple RoomPlan, or measure with AR on other supported devices. Walls, doors, windows and sinks are detected.</p> },
  { screen: "measurements", title: "Confirm measurements", body: <p>Check the width, depth and height and correct anything before you design.</p> },
  { screen: "catalog", title: "Choose products", body: <p>Pick Base, Wall, Tall and Island cabinets from the catalog and add them to the job.</p> },
  { screen: "aiLayout", title: "Get an AI-assisted layout", body: <p>AI suggests where each cabinet goes. The app then places the units to your exact measurements and checks the result.</p> },
  { screen: "estimate", title: "Save the design and estimate", body: <p>Add installation and delivery charges and a tax rate, and see the itemised totals.</p> },
  { screen: "proposal", title: "Download the proposal", body: <p>Generate a PDF proposal and download it to share with your customer.</p> },
];

const FEATURES: [IconName, string, string][] = [
  ["scan", "LiDAR room scan", "Scan the kitchen with Apple RoomPlan on LiDAR iPhones and iPads running iOS 16 or later."],
  ["ruler", "AR measure", "No LiDAR? Measure the room with augmented reality on other supported devices."],
  ["catalog", "Product catalog", "Search Base, Wall, Tall and Island cabinets, view details and add them to a job."],
  ["sparkle", "AI layout", "AI suggests cabinet placement; the app fits each unit to exact measurements and checks it."],
  ["calculator", "Instant estimate", "Installation, delivery and tax added to itemised totals as you build the design."],
  ["file", "PDF proposal", "Generate a clean proposal for the customer and download it as a PDF."],
  ["dashboard", "Job tracking dashboard", "See active jobs, proposals sent, this month's revenue and recent jobs at a glance."],
  ["lock", "Secure accounts", "Email verification codes, hashed passwords and role-based access for owners and staff."],
];

const GALLERY: [ScreenKey, string, string, string][] = [
  ["dashboard", "Dashboard", "Your jobs at a glance", "Home dashboard showing active jobs, proposals sent, this month's revenue and recent jobs"],
  ["jobs", "Jobs", "Filter by status and search", "Jobs list with search and status filters: New, In Progress, Proposal Sent and Completed"],
  ["roomScan", "Room scan", "LiDAR or AR measure", "Room scan in progress with detected walls, a window, a door and a sink"],
  ["catalog", "Catalog", "Add cabinets to the job", "Product catalog with search and Base, Wall, Tall and Island filters"],
  ["aiLayout", "AI layout", "Placed to exact measurements", "Top-down kitchen plan with an AI-suggested cabinet layout marked as fitting the measurements"],
  ["proposal", "Proposal", "Download as PDF", "PDF proposal preview with a download button"],
];

const AUDIENCE: [IconName, string, string][] = [
  ["store", "Cabinet shops", "Give every salesperson the same fast, consistent way to measure, design and quote, with owner and staff roles."],
  ["pencil", "Kitchen designers", "Start from real room measurements and a fitted layout instead of a blank page."],
  ["wrench", "Installers", "Measurements, products and notes stay with the job, so nothing gets lost on the way to install day."],
  ["briefcase", "Sales reps", "Leave every visit with a priced proposal in the customer's hands and a job you can track to completion."],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.appName,
      url: `${SITE.url}/`,
      logo: `${SITE.url}/icon-512.png`,
      email: SITE.contactEmail,
    },
    {
      "@type": "SoftwareApplication",
      name: SITE.appName,
      applicationCategory: "BusinessApplication",
      operatingSystem: "iOS 15.0 or later",
      description:
        "Kitchen cabinet design and sales app for cabinet businesses: LiDAR room scan or AR measuring, product catalog, AI-assisted cabinet layout, estimates and PDF proposals.",
      url: `${SITE.url}/`,
      image: `${SITE.url}/og-image.png`,
      ...(SITE.appStoreUrl ? { installUrl: SITE.appStoreUrl } : {}),
      ...(SITE.developerName ? { author: { "@type": "Person", name: SITE.developerName } } : {}),
      publisher: { "@id": `${SITE.url}/#organization` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {/* 1. Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div className="hero__copy">
            <span className="eyebrow">Kitchen cabinet design and sales app</span>
            <h1 id="hero-title">
              Measure. Design. Quote. <span>All in one visit.</span>
            </h1>
            <p className="lead">SnapNDesign lets your team scan the kitchen, plan the cabinets, price the job and hand over a PDF proposal before leaving the customer&apos;s home.</p>
            <div className="btn-row">
              <AppStoreButton />
              <a className="btn btn--secondary" href="#how-it-works">
                See how it works <Icon name="arrow-right" />
              </a>
            </div>
            <p className="hero__note">
              <Icon name="info" />
              <span>For cabinet businesses and their staff. Runs on iOS 15 or later. LiDAR room scanning needs iOS 16 and a LiDAR-equipped iPhone or iPad; other devices use AR measuring.</span>
            </p>
          </div>
          <Scene3D
            scene="kitchen"
            tag="Scan · Design · Quote"
            fallback={
              // eslint-disable-next-line @next/next/no-img-element -- static SVG fallback
              <img
                src="/hero-kitchen.svg"
                width={724}
                height={665}
                fetchPriority="high"
                alt="Illustration of a kitchen being planned: a row of base cabinets with a countertop and sink, wall cabinets, a tall cabinet, and measuring lines showing 3000 mm and 2170 mm."
              />
            }
          />
        </div>
      </section>

      {/* 2. Problem and promise */}
      <section className="section section--cream" aria-labelledby="promise-title">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Why SnapNDesign</span>
            <h2 id="promise-title">Win the job while you&apos;re still in the kitchen</h2>
            <p>Most cabinet sales stall between the first visit and the quote. SnapNDesign closes that gap.</p>
          </div>
          <div className="grid grid--3">
            {(
              [
                ["ruler", "Measurements on paper get lost, misread or need a second visit.", "Capture the room in one pass", "Scan with LiDAR or measure with AR. Walls, doors, windows and sinks are picked up for you."],
                ["sparkle", "Drawing a layout back at the office can take days.", "A layout on the spot", "AI suggests where each cabinet goes, then the app places every unit to your exact measurements and checks the fit."],
                ["file", "By the time the quote arrives, the customer has moved on.", "A proposal before you leave", "Add installation, delivery and tax, see itemised totals, and download a PDF proposal for the customer."],
              ] as [IconName, string, string, string][]
            ).map(([icon, problem, title, text], i) => (
              <article key={title} className="card problem-card tilt reveal" style={delay(i * 0.08)}>
                <div className="card__icon"><Icon name={icon} /></div>
                <p className="problem">
                  <span className="label label--before">The problem</span>
                  {problem}
                </p>
                <span className="label label--after">With SnapNDesign</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How it works */}
      <section className="section" id="how-it-works" aria-labelledby="hiw-title">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">How it works</span>
            <h2 id="hiw-title">Eight steps from first visit to proposal</h2>
            <p>The app follows the way a site visit actually runs. Scroll through the steps to see each screen.</p>
          </div>
          <Timeline steps={STEPS} />
          <p className="mt-lg reveal">
            <Link className="btn btn--secondary" href="/how-it-works">
              Read the full walkthrough <Icon name="arrow-right" />
            </Link>
          </p>
        </div>
      </section>

      {/* 4. Features */}
      <section className="section section--cream" aria-labelledby="features-title">
        <div className="container">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">Features</span>
            <h2 id="features-title">Everything a site visit needs, in one app</h2>
            <p>Built for the people who measure, design and sell kitchen cabinets.</p>
          </div>
          <div className="grid grid--4">
            {FEATURES.map(([icon, title, text], i) => (
              <article key={title} className="card tilt reveal" style={delay((i % 4) * 0.05)}>
                <div className="card__icon"><Icon name={icon} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <p className="center mt-lg reveal">
            <Link className="btn btn--secondary" href="/features">
              Explore all features <Icon name="arrow-right" />
            </Link>
          </p>
        </div>
      </section>

      {/* 5. App screens */}
      <section className="section" aria-labelledby="screens-title">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Inside the app</span>
            <h2 id="screens-title">Clean screens, made for the job site</h2>
            <p>Big, clear controls you can use with one hand while you walk the room.</p>
          </div>
          <Gallery>
            {GALLERY.map(([k, title, sub, alt], i) => (
              <figure key={k} className="gallery__item reveal" style={delay(i * 0.05)}>
                <div className="phone">
                  <div className="phone__screen">
                    <Screen k={k} alt={alt} />
                  </div>
                </div>
                <figcaption>
                  {title}
                  <span>{sub}</span>
                </figcaption>
              </figure>
            ))}
          </Gallery>
        </div>
      </section>

      {/* 6. Who it's for */}
      <section className="section section--cream" aria-labelledby="who-title">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Who it&apos;s for</span>
            <h2 id="who-title">Made for cabinet businesses, not homeowners</h2>
            <p>SnapNDesign is a business tool. Owners and their staff use it with customers, on site.</p>
          </div>
          <div className="grid grid--2">
            {AUDIENCE.map(([icon, title, text], i) => (
              <article key={title} className="card audience-card tilt reveal" style={delay((i % 2) * 0.06)}>
                <div className="card__icon"><Icon name={icon} /></div>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Privacy strip */}
      <section className="section section--dark" aria-labelledby="trust-title">
        <div className="container trust">
          <div className="reveal">
            <span className="eyebrow">Privacy and trust</span>
            <h2 id="trust-title">Your customers&apos; details stay your business</h2>
            <p>SnapNDesign collects only what it needs to run your jobs. We don&apos;t sell personal information and we don&apos;t use it for advertising.</p>
            <div className="btn-row">
              <Link className="btn btn--light" href="/privacy">Read the Privacy Policy</Link>
              <Link className="btn btn--ghost-light" href="/delete-account">How to delete your account</Link>
            </div>
          </div>
          <ul className="trust__points reveal" style={delay(0.1)}>
            <li><Icon name="ban" />No ads.</li>
            <li><Icon name="eye-off" />No tracking.</li>
            <li><Icon name="trash" />You can delete your account in the app.</li>
            <li><Icon name="lock" />Encrypted in transit, passwords hashed.</li>
          </ul>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="section" aria-labelledby="faq-title">
        <div className="container container--narrow">
          <div className="section-head section-head--center reveal">
            <span className="eyebrow">FAQ</span>
            <h2 id="faq-title">Questions, answered</h2>
          </div>
          <div className="faq reveal">
            <Faq q="Who is SnapNDesign for?"><p>Cabinet businesses: owners and their staff, such as salespeople, designers and installers. It&apos;s a tool for measuring and quoting customer kitchens, not a consumer design app.</p></Faq>
            <Faq q="Which devices does it work on?"><p>iPhone and iPad running iOS 15 or later. LiDAR room scanning needs iOS 16 or later and a device with a LiDAR scanner. On other devices you measure with AR instead.</p></Faq>
            <Faq q="Is there an Android version?"><p>SnapNDesign is available for iOS only.</p></Faq>
            <Faq q="Can I use the AI layout as-is for manufacturing?"><p>No. The AI layout is a starting point. The app places units to your measurements and checks the result, but a qualified professional should always check the design before anything is ordered, manufactured or installed.</p></Faq>
            <Faq q="How do I give the customer their proposal?"><p>When the design and estimate are saved, generate the PDF proposal and download it. You can then share it with your customer the way you normally would.</p></Faq>
            <Faq q="What happens to my customers' information?"><p>It&apos;s used only to run your jobs: layouts, estimates and proposals. We don&apos;t sell it or use it for advertising. See the <Link href="/privacy">Privacy Policy</Link> for full details.</p></Faq>
            <Faq q="How do I delete my account?"><p>In the app, go to Settings, then Delete Account. Choose a reason if you like and confirm. Can&apos;t open the app? <Link href="/delete-account">Here&apos;s how to ask us by email</Link>.</p></Faq>
          </div>
          <p className="center mt-lg">
            <Link href="/support">More answers on the Support page</Link>
          </p>
        </div>
      </section>

      {/* Final call to action */}
      <section className="section" id="download" aria-labelledby="cta-title" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-band reveal">
            <div>
              <h2 id="cta-title">Your next kitchen visit could end with a proposal</h2>
              <p>
                Get SnapNDesign on the App Store for iPhone and iPad. Questions first? <Link href="/support#contact">Get in touch</Link>.
              </p>
            </div>
            <div className="btn-row">
              <AppStoreButton light />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
