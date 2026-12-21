import RegisterCompanyForm from "@/components/RegisterCompanyForm";
import { PageHero } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Register your company",
  description:
    "Create a SnapNDesign company account. Your company admin manages staff and the product catalog in the admin dashboard; staff sign in on the mobile app.",
  path: "/register",
});

export default function RegisterPage() {
  return (
    <>
      <PageHero
        eyebrow="For companies"
        title="Register your company"
        lead="Create your company account. You'll manage your staff and catalog in the admin dashboard, and your staff sign in on the mobile app with the email you add for them."
      />
      <section className="section">
        <div className="container container--narrow">
          <RegisterCompanyForm />
        </div>
      </section>
    </>
  );
}
