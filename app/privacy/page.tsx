/*
  NOTE FOR THE SITE OWNER (not shown on the page):
  This policy was drafted to describe the app's actual data practices; have it reviewed by a legal professional.
  Every highlighted [CONFIRM: ...] item must be checked and replaced before you publish this page or enter
  its URL in App Store Connect. Keep it consistent with your App Store privacy "nutrition label" answers.
*/
import Link from "next/link";
import Toc from "@/components/Toc";
import { Confirm, Mail, PageHero, Path } from "@/components/ui";
import { pageMeta } from "@/lib/meta";
import { OWNER, PUBLISHER, SITE } from "@/lib/site";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "How the SnapNDesign app collects, uses, shares and protects information, the choices you have, and how to delete your account.",
  path: "/privacy",
});

const TOC: [string, string][] = [
  ["summary", "Summary"],
  ["who-we-are", "Who we are"],
  ["scope", "What this policy covers"],
  ["information-we-collect", "Information we collect"],
  ["device-permissions", "Device permissions"],
  ["how-we-use", "How we use information"],
  ["no-ads-no-tracking", "No selling, ads or tracking"],
  ["service-providers", "Service providers"],
  ["business-users", "Customer information you enter"],
  ["retention", "Retention and deletion"],
  ["security", "Security"],
  ["your-rights", "Your rights and choices"],
  ["gdpr", "EEA and UK users"],
  ["california", "California residents"],
  ["children", "Children"],
  ["website", "This website"],
  ["changes", "Changes to this policy"],
  ["contact", "Contact us"],
];

const privacy = SITE.contactEmail;

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        lead="This policy explains what information the SnapNDesign app collects, why, who it's shared with, and the choices you have. We've written it in plain English."
      >
        <p className="meta">
          <span><strong>Effective date:</strong> {SITE.policyEffectiveDate}</span>
          <span><strong>Last updated:</strong> {SITE.policyLastUpdated}</span>
        </p>
      </PageHero>

      <div className="container legal-layout">
        <Toc items={TOC} />

        <article className="prose">
          <h2 id="summary">1. Summary</h2>
          <div className="summary-box">
            <ul>
              <li>SnapNDesign is a business app for kitchen cabinet companies and their staff.</li>
              <li>We collect account details, the job and customer details you enter, room measurements and designs, and support messages, so the app can work.</li>
              <li>We do <strong>not</strong> sell personal information, show ads, or track you across other apps and websites.</li>
              <li>We use a small number of service providers to host data, store images, send emails and plan cabinet layouts. They are listed in <a href="#service-providers">section 8</a>.</li>
              <li>You can delete your account at any time in the app: <Path steps={["Settings", "Delete Account"]} />.</li>
            </ul>
          </div>

          <h2 id="who-we-are">2. Who we are</h2>
          <p>SnapNDesign is a personal project. The SnapNDesign app (&ldquo;the app&rdquo;) and this website are provided by {PUBLISHER} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo; in this policy). They are not run by a company. For privacy law purposes, the developer is responsible for the personal information described in this policy.</p>
          <p>You can contact us about privacy at <Mail email={privacy} subject="Privacy question" />.</p>

          <h2 id="scope">3. What this policy covers</h2>
          <p>This policy covers the SnapNDesign iOS app, the services behind it, and this website. In it, &ldquo;you&rdquo; means a person who has a SnapNDesign account: a business owner or a member of their staff (&ldquo;business users&rdquo;).</p>
          <p>SnapNDesign is not a consumer app. Business users enter information about their own customers (homeowners and other clients). <a href="#business-users">Section 9</a> explains how we handle that information.</p>

          <h2 id="information-we-collect">4. Information we collect</h2>
          <h3>4.1 Account information</h3>
          <ul>
            <li>First name and last name</li>
            <li>Email address</li>
            <li>Password. We store it only in hashed form, never in plain text, and we can&apos;t see it.</li>
            <li>Phone number and address (optional)</li>
            <li>Profile photo (optional)</li>
          </ul>
          <h3>4.2 Customer information you enter into jobs</h3>
          <p>When you create a job, you can enter your customer&apos;s name, property address, phone number, email address, and job notes.</p>
          <h3>4.3 Room and design data</h3>
          <ul>
            <li>Room scans and measurements, including dimensions and the walls, doors, windows and sinks detected</li>
            <li>Products you select and their quantities</li>
            <li>Layouts and design images</li>
            <li>Estimates (such as installation charge, delivery charge, tax rate and totals) and proposal PDFs</li>
          </ul>
          <h3>4.4 Support messages</h3>
          <p>If you use the Contact Us form in the app, or email us, we receive your name, email address, phone number (if you give it) and your message.</p>
          <h3>4.5 Notification preferences</h3>
          <p>Your choices about which notifications you receive.</p>
          <h3>4.6 Technical data</h3>
          <p>Information needed to run the service securely, such as authentication tokens that keep you signed in, and basic request logs (for example, the time of a request and whether it succeeded). <Confirm>state whether server logs record IP addresses, and if so how long they are kept</Confirm></p>
          <p>The app contains no advertising or cross-app tracking SDKs.</p>

          <h2 id="device-permissions">5. Device permissions</h2>
          <p>The app asks for permission before using these features. You can say no, or change your mind later in iOS Settings → SnapNDesign.</p>
          <div className="table-wrap">
            <table>
              <caption className="visually-hidden">Device permissions and why they are used</caption>
              <thead>
                <tr><th scope="col">Permission</th><th scope="col">Why we ask</th><th scope="col">If you say no</th></tr>
              </thead>
              <tbody>
                <tr><td>Camera</td><td>To take a profile photo, and to measure rooms with AR or scan them with LiDAR</td><td>You can&apos;t scan or measure rooms or take a profile photo with the camera</td></tr>
                <tr><td>Photo library</td><td>To choose a profile photo</td><td>You can&apos;t pick a profile photo from your library</td></tr>
              </tbody>
            </table>
          </div>
          <p>Room scanning and AR measuring run on your device. <Confirm>state whether raw scan data or camera images are uploaded to our servers, or only the resulting measurements and room outline</Confirm></p>

          <h2 id="how-we-use">6. How we use information</h2>
          <p>We use the information described above only to:</p>
          <ul>
            <li>create your account, keep it secure, and let you sign in;</li>
            <li>send you email verification codes, password-reset codes, and service notifications you&apos;ve chosen;</li>
            <li>run the job workflow: store jobs, measurements, selected products and designs;</li>
            <li>generate cabinet layouts, estimates and PDF proposals;</li>
            <li>respond to support requests; and</li>
            <li>keep the service reliable and secure, including diagnosing errors and preventing misuse.</li>
          </ul>

          <h2 id="no-ads-no-tracking">7. No selling, no advertising, no tracking</h2>
          <ul>
            <li>We do <strong>not</strong> sell personal information.</li>
            <li>We do <strong>not</strong> use personal information for advertising, and the app shows no ads.</li>
            <li>The app does not include advertising or cross-app tracking SDKs. We don&apos;t track you across other companies&apos; apps or websites, so the app does not show Apple&apos;s App Tracking Transparency prompt.</li>
          </ul>

          <h2 id="service-providers">8. Service providers and where data goes</h2>
          <p>We use the following providers to run SnapNDesign. They process data only on our instructions and only to provide their service to us.</p>
          <div className="table-wrap">
            <table>
              <caption className="visually-hidden">Service providers used by SnapNDesign</caption>
              <thead>
                <tr><th scope="col">Provider</th><th scope="col">What it does</th><th scope="col">Data involved</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td>Cloud hosting and database (MongoDB) <Confirm>hosting provider, e.g. MongoDB Atlas on AWS, and the country or region where data is stored</Confirm><br /><a href="https://www.mongodb.com/legal/privacy/privacy-policy" rel="noopener">MongoDB privacy policy</a></td>
                  <td>Runs the app&apos;s backend and stores account, job and design data</td>
                  <td>All the categories in section 4</td>
                </tr>
                <tr>
                  <td>Cloudinary<br /><a href="https://cloudinary.com/privacy" rel="noopener">Cloudinary privacy policy</a></td>
                  <td>Stores and delivers images</td>
                  <td>Profile photos, layout and design images</td>
                </tr>
                <tr>
                  <td>Email service <Confirm>email provider name and link to its privacy policy</Confirm></td>
                  <td>Sends one-time codes and notifications</td>
                  <td>Your name and email address, and the message content</td>
                </tr>
                <tr>
                  <td>AI model service <Confirm>name the service, e.g. Google Gemini or a self-hosted model</Confirm><br /><a href="https://policies.google.com/privacy" rel="noopener">Google privacy policy</a> (if Google Gemini is used)</td>
                  <td>Suggests where cabinets go in the layout</td>
                  <td><Confirm>exactly what is sent, e.g. only room dimensions, detected features and the selected cabinet list, with no customer names or contact details; and whether the provider may keep or train on it</Confirm></td>
                </tr>
                <tr>
                  <td>Shorebird<br /><a href="https://shorebird.dev/privacy" rel="noopener">Shorebird privacy policy</a></td>
                  <td>Delivers over-the-air code updates to the app</td>
                  <td>No personal data. <Confirm>that Shorebird receives no personal data, only app version and update information</Confirm></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>We may also disclose information if the law requires it, to protect the rights and safety of our users or others, or if ownership of the app is transferred to someone else (in which case this policy would continue to apply to your information and we would tell you before it changes).</p>

          <h2 id="business-users">9. Customer information you enter</h2>
          <p>When you enter details about your own customers, you decide what to enter and why. You are responsible for having a lawful basis to collect that information and enter it into SnapNDesign, and for telling your customers how you use it where the law requires. We process it on your behalf to provide the app, and we don&apos;t use your customers&apos; details for our own purposes.</p>
          <p>If one of your customers asks us about their information, we&apos;ll refer them to you, and help you respond where we can.</p>

          <h2 id="retention">10. Retention and deletion</h2>
          <p>We keep your information while your account is active.</p>
          <p><strong>Deleting your account in the app.</strong> Go to <Path steps={["Settings", "Delete Account"]} />, choose a reason if you want to (optional), and confirm. This removes your account and the data associated with it, including your jobs, customer information, measurements, designs, estimates and proposals. <Confirm>exact deletion behaviour: whether deletion is immediate, how long it takes to remove data from backups and from Cloudinary, what happens to a business&apos;s data when an owner or staff member deletes their account, and anything kept for legal, tax or fraud-prevention reasons and for how long</Confirm></p>
          <p><strong>Without the app.</strong> Email <Mail email={privacy} subject="Delete my SnapNDesign account" /> from the email address on your account with the subject &ldquo;Delete my SnapNDesign account&rdquo;. We may ask you to confirm the request so we know it&apos;s really you. See <Link href="/delete-account">Delete your account</Link> for step-by-step instructions.</p>
          <p>Support messages are kept as long as needed to resolve your request and for our records. <Confirm>retention period for support messages</Confirm></p>

          <h2 id="security">11. Security</h2>
          <ul>
            <li>Data is encrypted in transit using HTTPS.</li>
            <li>Passwords are stored only as hashes.</li>
            <li>Access to the service uses token-based authentication.</li>
            <li>Access within a business account is limited by role (owner and staff).</li>
          </ul>
          <p>No method of storing or sending data is 100% secure, so we can&apos;t guarantee absolute security. If we become aware of a breach that affects your information, we&apos;ll notify you and the authorities where the law requires.</p>

          <h2 id="your-rights">12. Your rights and choices</h2>
          <ul>
            <li><strong>Access and correction.</strong> You can view and update your profile in the app. To ask for a copy of your information, or to correct anything you can&apos;t change yourself, email us.</li>
            <li><strong>Deletion.</strong> Delete your account in the app, or ask us by email (see <a href="#retention">section 10</a>).</li>
            <li><strong>Permissions.</strong> Turn camera or photo access on or off at any time in iOS Settings.</li>
            <li><strong>Notifications.</strong> Change which notifications you receive in the app&apos;s notification settings or in iOS Settings.</li>
          </ul>
          <p>To make a request, email <Mail email={privacy} subject="Privacy request" />. We&apos;ll respond within the time the law requires, and we won&apos;t treat you differently for using your rights.</p>

          <h2 id="gdpr">13. EEA and UK users (GDPR and UK GDPR)</h2>
          <p><strong>Our role.</strong> For account information, we are the controller. For customer information that business users enter, the business user is the controller and we act as their processor.</p>
          <p><strong>Legal bases.</strong> We rely on:</p>
          <ul>
            <li><em>Contract</em>: to provide the app and your account;</li>
            <li><em>Legitimate interests</em>: to keep the service secure and reliable and to answer support requests;</li>
            <li><em>Consent</em>: for optional information such as a profile photo, and for device permissions, which you can withdraw at any time;</li>
            <li><em>Legal obligation</em>: where we must keep or disclose information by law.</li>
          </ul>
          <p><strong>Your rights.</strong> You can ask to access, correct, delete, restrict or object to our use of your information, and to receive it in a portable format. You can also complain to your local data protection authority (in the UK, the Information Commissioner&apos;s Office).</p>
          <p><strong>International transfers.</strong> Our providers may process data outside your country. Where information leaves the EEA or UK, we rely on appropriate safeguards such as adequacy decisions or the European Commission&apos;s Standard Contractual Clauses (and the UK Addendum). <Confirm>countries where data is processed and the safeguard used for each provider</Confirm></p>

          <h2 id="california">14. California residents (CCPA/CPRA)</h2>
          <p>In the last 12 months we have collected these categories of personal information, for the purposes in <a href="#how-we-use">section 6</a>:</p>
          <ul>
            <li><strong>Identifiers</strong>: name, email address, phone number, postal address;</li>
            <li><strong>Customer records</strong>: business contact details and customer details entered into jobs;</li>
            <li><strong>Commercial information</strong>: products selected, estimates and proposals;</li>
            <li><strong>Visual information</strong>: profile photos and design images;</li>
            <li><strong>Internet or network activity</strong>: basic request logs needed to run the service;</li>
            <li><strong>Sensitive personal information</strong>: account login (email and password), used only to provide and secure your account.</li>
          </ul>
          <p>We do <strong>not</strong> sell or share personal information (including for cross-context behavioural advertising), and we have not done so in the last 12 months. You have the right to know, access, correct and delete your information, and not to be discriminated against for using these rights. You can make a request by email, or through an authorised agent. We&apos;ll verify requests before acting on them.</p>

          <h2 id="children">15. Children</h2>
          <p>SnapNDesign is a tool for businesses. It isn&apos;t directed to children under 13 (or under 16 where local law sets a higher age), and we don&apos;t knowingly collect their information. If you believe a child has given us information, contact us and we&apos;ll delete it.</p>

          <h2 id="website">16. This website</h2>
          <p>This website does not use cookies, analytics or advertising trackers, and all of its files, including fonts, are served from our own server. Like most web servers, ours keeps standard access logs (such as IP address, browser type and the page requested) to keep the site secure and working. <Confirm>how long your web server keeps access logs</Confirm> If you email us from the Support page, we receive the details you choose to send.</p>

          <h2 id="changes">17. Changes to this policy</h2>
          <p>We may update this policy as the app changes. We&apos;ll change the &ldquo;Last updated&rdquo; date at the top and, if the changes are significant, tell you in the app or by email before they take effect.</p>

          <h2 id="contact">18. Contact us</h2>
          <p>Questions or requests about privacy:</p>
          <p>
            {OWNER} (independent developer)
            <br />
            Email: <Mail email={privacy} subject="Privacy question" />
          </p>
        </article>
      </div>
    </>
  );
}
