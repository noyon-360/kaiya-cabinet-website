import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { Cfg, Confirm, Faq, Icon, Mail, PageHero, Path } from "@/components/ui";
import { pageMeta } from "@/lib/meta";
import { SITE } from "@/lib/site";

export const metadata = pageMeta({
  title: "Support and contact",
  description:
    "Get help with SnapNDesign: contact support, and answers about login and verification codes, passwords, LiDAR and AR measuring, PDF proposals and deleting your account.",
  path: "/support",
});

export default function SupportPage() {
  return (
    <>
      <PageHero eyebrow="Support" title="How can we help?" lead="Find a quick answer below, or send us a message and we'll get back to you." />

      <section className="section" id="contact" aria-labelledby="contact-title">
        <div className="container support-grid">
          <div className="contact-card">
            <h2 id="contact-title" className="mt-0">Contact support</h2>
            <div className="card">
              <div className="card__icon"><Icon name="mail" /></div>
              <div><h3>Email</h3><p><Mail subject="SnapNDesign support" /></p></div>
            </div>
            <div className="card">
              <div className="card__icon"><Icon name="clock" /></div>
              <div><h3>Response time</h3><p>We aim to reply <Cfg value={SITE.supportResponseTime} />.</p></div>
            </div>
            <div className="card">
              <div className="card__icon"><Icon name="phone" /></div>
              <div><h3>In the app</h3><p>Signed in? Use <strong>Contact Support</strong> in the app to send us a message.</p></div>
            </div>
            <p className="small muted">When you contact us we use your details only to answer you. See our <Link href="/privacy">Privacy Policy</Link>.</p>
          </div>
          <ContactForm />
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="faq-title">
        <div className="container container--narrow">
          <div className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2 id="faq-title">Common questions</h2>
          </div>

          <h3>Signing in</h3>
          <div className="faq">
            <Faq id="faq-otp" q="I didn't get my verification code">
              <p>Codes are sent by email to the address you signed up with. If it hasn&apos;t arrived within a few minutes:</p>
              <ul>
                <li>Check your spam, junk or promotions folder.</li>
                <li>Make sure the email address you entered is spelled correctly.</li>
                <li>Request a new code from the app, and use only the most recent one.</li>
                <li>If your company filters email, ask your IT contact to allow messages from <Confirm>sending email domain</Confirm>.</li>
              </ul>
              <p>Still nothing? Email <Mail subject="Verification code not received" /> from the same address.</p>
            </Faq>
            <Faq q="My code says it's invalid or expired">
              <p>Request a new code and enter it straight away. If you asked for more than one, use the code from the newest email. Check you&apos;re entering it for the same email address you signed up with.</p>
            </Faq>
            <Faq id="faq-password" q="I forgot my password">
              <p>On the login screen, tap <strong>Forgot password</strong>, enter your email and follow the code we send you to set a new password. If you&apos;re signed in and just want a new one, use <strong>Change password</strong> in the app.</p>
            </Faq>
          </div>

          <h3 className="mt-lg">Measuring</h3>
          <div className="faq">
            <Faq id="faq-devices" q="Do I need a LiDAR device? What's the difference between LiDAR scan and AR measure?">
              <p>The app runs on iOS 15 or later.</p>
              <ul>
                <li><strong>LiDAR room scan</strong> uses Apple RoomPlan. It needs iOS 16 or later and an iPhone or iPad with a LiDAR scanner. It detects walls, doors, windows and sinks as you scan.</li>
                <li><strong>AR measure</strong> is used on other supported devices. You measure the room with augmented reality through the camera.</li>
              </ul>
              <p>Either way, you confirm the width, depth and height before designing. SnapNDesign isn&apos;t available on Android.</p>
            </Faq>
            <Faq q="The camera won't open for scanning">
              <p>The app needs camera permission to scan and measure. Open iOS <strong>Settings → SnapNDesign</strong> and turn on <strong>Camera</strong>, then reopen the app.</p>
            </Faq>
          </div>

          <h3 className="mt-lg">Designs and proposals</h3>
          <div className="faq">
            <Faq id="faq-proposal" q="How do I download a proposal?">
              <p>Open the job, make sure the design and estimate are saved (installation, delivery and tax included), then generate the PDF proposal and download it. You can share the PDF with your customer from your device.</p>
            </Faq>
            <Faq q="Can I rely on the AI layout?">
              <p>Use it as a starting point. AI suggests where cabinets go and the app places them to your measurements and checks the result, but a qualified professional must review every design before ordering, manufacturing or installation.</p>
            </Faq>
          </div>

          <h3 className="mt-lg">Your account</h3>
          <div className="faq">
            <Faq id="faq-delete" q="How do I delete my account?">
              <p>In the app, go to <Path steps={["Settings", "Delete Account"]} />, choose a reason if you want to, and confirm. If you can&apos;t open the app, follow the email route on our <Link href="/delete-account">Delete your account</Link> page.</p>
            </Faq>
            <Faq q="How is my data used?">
              <p>Only to run the app for you. We don&apos;t sell personal information, show ads or track you. Read the full <Link href="/privacy">Privacy Policy</Link>.</p>
            </Faq>
          </div>
        </div>
      </section>
    </>
  );
}
