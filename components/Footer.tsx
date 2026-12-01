import Link from "next/link";
import { BrandFull, Mail } from "@/components/ui";
import { OWNER, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="brand brand--footer" href="/" aria-label="SnapNDesign home">
              <BrandFull />
            </Link>
            <p>Measure, design and quote kitchen cabinet jobs in one visit. Built for cabinet businesses and their teams.</p>
            <p className="small">
              <Mail />
            </p>
          </div>
          <nav aria-labelledby="f-product">
            <h2 id="f-product">Product</h2>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/features">Features</Link></li>
              <li><Link href="/how-it-works">How it works</Link></li>
            </ul>
          </nav>
          <nav aria-labelledby="f-help">
            <h2 id="f-help">Help</h2>
            <ul>
              <li><Link href="/support">Support and FAQ</Link></li>
              <li><Link href="/support#contact">Contact us</Link></li>
              <li><Link href="/delete-account">Delete your account</Link></li>
            </ul>
          </nav>
          <nav aria-labelledby="f-legal">
            <h2 id="f-legal">Legal</h2>
            <ul>
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms of Use</Link></li>
            </ul>
          </nav>
        </div>
        <div className="footer-bottom">
          <p className="mt-0">
            &copy; {SITE.copyrightYear} {OWNER}. All rights reserved.
          </p>
          <p className="mt-0">Apple, App Store, iPhone and iPad are trademarks of Apple Inc.</p>
        </div>
      </div>
    </footer>
  );
}
