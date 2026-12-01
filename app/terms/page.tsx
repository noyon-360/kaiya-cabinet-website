/* NOTE FOR THE SITE OWNER (not shown on the page): these terms are a plain-language draft;
   have them reviewed by a legal professional before publishing. */
import Link from "next/link";
import Toc from "@/components/Toc";
import { Cfg, Confirm, Mail, PageHero } from "@/components/ui";
import { pageMeta } from "@/lib/meta";
import { OWNER, PUBLISHER, SITE } from "@/lib/site";

export const metadata = pageMeta({
  title: "Terms of Use",
  description: "The plain-language terms for using the SnapNDesign app and website.",
  path: "/terms",
});

const TOC: [string, string][] = [
  ["agreement", "Agreement"],
  ["accounts", "Accounts"],
  ["acceptable-use", "Acceptable use"],
  ["your-content", "Your content and customer data"],
  ["estimates", "Estimates and proposals"],
  ["ai-layouts", "AI layouts"],
  ["availability", "Availability and updates"],
  ["warranty", "No warranty"],
  ["liability", "Limitation of liability"],
  ["ending", "Ending your use"],
  ["law", "Governing law"],
  ["changes", "Changes"],
  ["contact", "Contact"],
];

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Use" lead="These terms apply when you use the SnapNDesign app and website. They're short and written in plain language. Please read them.">
        <p className="meta"><span><strong>Effective date:</strong> {SITE.termsEffectiveDate}</span></p>
      </PageHero>

      <div className="container legal-layout">
        <Toc items={TOC} />
        <article className="prose">
          <h2 id="agreement">1. Agreement</h2>
          <p>SnapNDesign is a personal project provided by {PUBLISHER} (&ldquo;we&rdquo;, &ldquo;us&rdquo;), not by a company. By creating an account or using the app, you agree to these terms and to our <Link href="/privacy">Privacy Policy</Link>. If you use SnapNDesign for a business, you confirm you&apos;re allowed to accept these terms for that business. Your use of the app downloaded from the App Store is also subject to Apple&apos;s standard terms.</p>

          <h2 id="accounts">2. Accounts</h2>
          <ul>
            <li>Give accurate information and keep it up to date.</li>
            <li>Keep your password and verification codes private. You&apos;re responsible for activity on your account.</li>
            <li>Business owners are responsible for the staff they give access to and the roles they assign.</li>
            <li>Tell us straight away at <Mail subject="Account security" /> if you think your account has been misused.</li>
          </ul>

          <h2 id="acceptable-use">3. Acceptable use</h2>
          <p>Don&apos;t use SnapNDesign to:</p>
          <ul>
            <li>break the law or anyone&apos;s rights, including privacy and data protection rights;</li>
            <li>enter information about people unless you have a lawful basis to do so;</li>
            <li>upload anything harmful, offensive or that you don&apos;t have the right to use;</li>
            <li>try to access other accounts or data, or test, probe or disrupt the service;</li>
            <li>copy, reverse engineer or resell the app, except where the law allows.</li>
          </ul>

          <h2 id="your-content">4. Your content and customer data</h2>
          <p>You own the information you enter, including jobs, customer details, measurements and designs. You give us permission to store and process it only to provide the service to you, as described in the Privacy Policy. You&apos;re responsible for the customer information you enter and for having a lawful basis to use it.</p>

          <h2 id="estimates">5. Estimates and proposals are yours</h2>
          <p>Prices, charges, tax rates, estimates and proposals you create in SnapNDesign are your business&apos;s own offers to your customers. You&apos;re responsible for checking they&apos;re accurate and complete, and for your agreements with your customers. We&apos;re not a party to those agreements.</p>

          <h2 id="ai-layouts">6. AI layouts are suggestions</h2>
          <p>The app uses AI to suggest cabinet layouts and then places units to the measurements provided and checks the result. Room scans, AR measurements and layouts can still contain errors. <strong>Every layout and measurement must be checked by a qualified professional before anything is ordered, manufactured or installed.</strong> We are not responsible for losses caused by relying on a layout or measurement without that check.</p>

          <h2 id="availability">7. Availability and updates</h2>
          <p>We work to keep SnapNDesign running, but it may sometimes be unavailable. We may update, change or remove features, and we may deliver app updates over the air.</p>

          <h2 id="warranty">8. No warranty</h2>
          <p>SnapNDesign is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;. To the extent the law allows, we make no warranties, express or implied, including that the app will be error-free, uninterrupted, or fit for a particular purpose, or that measurements, layouts or estimates will be accurate.</p>

          <h2 id="liability">9. Limitation of liability</h2>
          <p>To the extent the law allows, we are not liable for indirect, incidental, special or consequential losses, or for lost profits, revenue, data or business opportunities, arising from your use of SnapNDesign. Our total liability for any claim relating to the service is limited to <Confirm>liability cap, e.g. the amount you paid us in the 12 months before the claim, or a fixed amount</Confirm>. Nothing in these terms limits liability that can&apos;t be limited by law, or your statutory rights as a consumer where they apply.</p>

          <h2 id="ending">10. Ending your use</h2>
          <p>You can stop using SnapNDesign and <Link href="/delete-account">delete your account</Link> at any time. We may suspend or close accounts that break these terms or put the service or other users at risk.</p>

          <h2 id="law">11. Governing law</h2>
          <p>These terms are governed by the laws of <Cfg value={SITE.governingLaw} />. Disputes will be handled by the courts there, unless the law where you live says otherwise.</p>

          <h2 id="changes">12. Changes to these terms</h2>
          <p>We may update these terms. We&apos;ll change the effective date above and, for significant changes, let you know in the app or by email. If you keep using SnapNDesign after changes take effect, you accept the updated terms.</p>

          <h2 id="contact">13. Contact</h2>
          <p>
            {OWNER} (independent developer)
            <br />
            Email: <Mail subject="Terms question" />
          </p>
        </article>
      </div>
    </>
  );
}
