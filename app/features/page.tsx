import Link from "next/link";
import Scene3D from "@/components/Scene3D";
import { Icon, PageHero, Phone, delay, type IconName } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Features",
  description:
    "LiDAR room scan, AR measuring, cabinet catalog, AI-assisted layout, estimates with tax and delivery, PDF proposals and job tracking for cabinet businesses.",
  path: "/features",
});

function Checks({ items }: { items: string[] }) {
  return (
    <ul className="check-list">
      {items.map((t) => (
        <li key={t}>
          <Icon name="check" />
          {t}
        </li>
      ))}
    </ul>
  );
}

const RUN: [IconName, string, string][] = [
  ["dashboard", "Home dashboard", "Active jobs, proposals sent, this month's revenue and your most recent jobs on one screen."],
  ["search", "All jobs", "Search every job and filter by status: New, In Progress, Proposal Sent or Completed."],
  ["lock", "Secure accounts", "Email and password sign-in, email one-time codes, password reset, and access by role for owners and staff."],
  ["user", "Profile and settings", "Update your profile and photo, and change your password."],
  ["bell", "Notification settings", "Choose which notifications you receive."],
  ["mail", "Support and account control", "Contact support from inside the app, or delete your account from Settings at any time."],
];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title="One app for the whole site visit"
        lead="From the first measurement to a downloadable proposal, SnapNDesign keeps every part of a kitchen cabinet job in one place."
        visual={<Scene3D scene="catalog" className="hero-stage--page" tag="Base · Wall · Tall · Island" fallback={<Phone k="catalog" alt="Product catalog with Base, Wall, Tall and Island cabinets" />} />}
      />

      <section className="section">
        <div className="container">
          <div className="feature-group">
            <div className="feature-group__head reveal"><span className="num">01</span><h2 className="mt-0">Capture the room</h2></div>
            <div className="feature-row reveal">
              <div>
                <h3>LiDAR room scan</h3>
                <p className="muted">On iPhones and iPads with a LiDAR scanner running iOS 16 or later, SnapNDesign uses Apple RoomPlan to scan the kitchen. Walk the room and the app picks up the walls, doors, windows and sinks.</p>
                <h3 className="mt-lg">AR measure</h3>
                <p className="muted">On other supported devices, measure the room with augmented reality instead. You still end up with the dimensions you need to design.</p>
                <h3 className="mt-lg">Confirm measurements</h3>
                <p className="muted">Before you design, review the width, depth and height and correct anything that needs it.</p>
                <Checks items={["Walls, doors, windows and sinks detected", "Width, depth and height to confirm before designing", "Measurements saved to the job"]} />
              </div>
              <div className="phone-wrap"><Phone k="roomScan" alt="Room scan showing detected walls, a window, a door and a sink" /></div>
            </div>
          </div>

          <div className="feature-group">
            <div className="feature-group__head reveal"><span className="num">02</span><h2 className="mt-0">Design the layout</h2></div>
            <div className="feature-row feature-row--flip reveal">
              <div>
                <h3>Product catalog</h3>
                <p className="muted">Browse and search the catalog by category (Base, Wall, Tall and Island cabinets), open product details and add units and quantities to the job.</p>
                <Checks items={["Search and product details", "Base, Wall, Tall and Island categories", "Add products and quantities to a job"]} />
              </div>
              <div className="phone-wrap"><Phone k="catalog" alt="Product catalog with search and category filters" /></div>
            </div>
            <div className="feature-row reveal">
              <div>
                <h3>AI-assisted layout</h3>
                <p className="muted">AI suggests where each selected cabinet should go. Then the software takes over: it places every unit to your exact measurements and checks the result.</p>
                <div className="callout">
                  <Icon name="info" />
                  <p>The layout is a suggestion. A qualified professional should always check the design before anything is ordered, manufactured or installed.</p>
                </div>
              </div>
              <div className="phone-wrap"><Phone k="aiLayout" alt="Top-down plan with the suggested cabinet layout" /></div>
            </div>
          </div>

          <div className="feature-group">
            <div className="feature-group__head reveal"><span className="num">03</span><h2 className="mt-0">Price and propose</h2></div>
            <div className="feature-row feature-row--flip reveal">
              <div>
                <h3>Instant estimate</h3>
                <p className="muted">Save the design and build the estimate in the same flow. Add an installation charge, a delivery charge and a tax rate, and see itemised totals.</p>
                <h3 className="mt-lg">PDF proposal</h3>
                <p className="muted">Generate a proposal for the customer and download it as a PDF, ready to share.</p>
                <Checks items={["Installation and delivery charges", "Tax rate and itemised totals", "Downloadable PDF proposal"]} />
              </div>
              <div className="phone-wrap"><Phone k="estimate" alt="Estimate screen with cabinets, installation, delivery, tax and total" /></div>
            </div>
          </div>

          <div className="feature-group">
            <div className="feature-group__head reveal"><span className="num">04</span><h2 className="mt-0">Run the business</h2></div>
            <div className="grid grid--3">
              {RUN.map(([icon, title, text], i) => (
                <article key={title} className="card tilt reveal" style={delay((i % 3) * 0.05)}>
                  <div className="card__icon"><Icon name={icon} /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="devices-title">
        <div className="container container--narrow">
          <div className="section-head reveal">
            <span className="eyebrow">Device support</span>
            <h2 id="devices-title">What you need</h2>
          </div>
          <div className="table-wrap reveal">
            <table>
              <caption className="visually-hidden">Device requirements for SnapNDesign features</caption>
              <thead>
                <tr><th scope="col">Feature</th><th scope="col">Requirement</th></tr>
              </thead>
              <tbody>
                <tr><td>The app</td><td>iPhone or iPad with iOS 15 or later</td></tr>
                <tr><td>LiDAR room scan (Apple RoomPlan)</td><td>iOS 16 or later on an iPhone or iPad with a LiDAR scanner</td></tr>
                <tr><td>AR measure</td><td>Used instead of the LiDAR scan on other supported devices</td></tr>
                <tr><td>Android</td><td>Not available</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="cta-title">
        <div className="container">
          <div className="cta-band reveal">
            <div>
              <h2 id="cta-title">See it in the order you&apos;d use it</h2>
              <p>Walk through the eight steps of a job, from sign-in to proposal.</p>
            </div>
            <div className="btn-row">
              <Link className="btn btn--light" href="/how-it-works">How it works <Icon name="arrow-right" /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
