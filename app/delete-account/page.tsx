import Link from "next/link";
import { Confirm, Icon, Mail, PageHero, Path } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Delete your account",
  description: "How to delete your SnapNDesign account in the app or by email, and what happens to your data.",
  path: "/delete-account",
});

export default function DeleteAccountPage() {
  return (
    <>
      <PageHero eyebrow="Your account" title="Delete your SnapNDesign account" lead="You can delete your account at any time, right in the app. If you can't open the app, you can ask us by email." />

      <section className="section">
        <div className="container container--narrow prose">
          <h2 id="in-app">Delete your account in the app</h2>
          <ol className="step-list">
            <li>Open SnapNDesign on your iPhone or iPad and sign in.</li>
            <li>Go to <Path steps={["Settings"]} />.</li>
            <li>Tap <Path steps={["Delete Account"]} />.</li>
            <li>Choose a reason for leaving. This is optional and helps us improve.</li>
            <li>Confirm to delete your account.</li>
          </ol>
          <div className="callout">
            <Icon name="info" />
            <p><strong>Download anything you need first.</strong> Once your account is deleted, we may not be able to recover your jobs, designs or proposals. Save copies of any PDF proposals you want to keep before you delete.</p>
          </div>

          <h2 id="what-is-deleted">What gets deleted</h2>
          <p>Deleting your account removes your account and the data associated with it:</p>
          <ul>
            <li>your account details: name, email, password hash, phone, address and profile photo;</li>
            <li>your jobs and the customer details entered in them;</li>
            <li>room scans and measurements;</li>
            <li>selected products, layouts and design images;</li>
            <li>estimates and proposal PDFs;</li>
            <li>your notification preferences.</li>
          </ul>
          <p><Confirm>how long deletion takes, including removal from backups and image storage; what happens to shared business data when an owner or a staff member deletes their account; and what, if anything, is kept for legal, tax or fraud-prevention reasons and for how long</Confirm></p>

          <h2 id="by-email">Can&apos;t open the app? Ask us by email</h2>
          <ol className="step-list">
            <li>Email <Mail subject="Delete my SnapNDesign account" /> from the email address registered to your account.</li>
            <li>Use the subject line <strong>&ldquo;Delete my SnapNDesign account&rdquo;</strong>. A reason is optional.</li>
            <li>We may reply to confirm it&apos;s really you before deleting anything.</li>
            <li>We&apos;ll confirm by email once your account has been deleted. <Confirm>target time to complete email deletion requests, e.g. within 30 days</Confirm></li>
          </ol>
          <p>For more about how we handle your data, read our <Link href="/privacy">Privacy Policy</Link>, or contact <Link href="/support">Support</Link>.</p>
        </div>
      </section>
    </>
  );
}
