import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-hero" style={{ border: 0 }}>
      <div className="container">
        <span className="eyebrow">404</span>
        <h1>We couldn&apos;t find that page</h1>
        <p className="lead">It may have moved. Try one of these instead.</p>
        <div className="btn-row" style={{ marginTop: 24 }}>
          <Link className="btn btn--primary" href="/">Home</Link>
          <Link className="btn btn--secondary" href="/support">Support</Link>
          <Link className="btn btn--secondary" href="/privacy">Privacy Policy</Link>
        </div>
      </div>
    </section>
  );
}
