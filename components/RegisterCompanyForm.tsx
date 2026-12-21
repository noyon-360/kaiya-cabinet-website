"use client";

/* Company registration: creates the company admin (owner) through the
   backend, then verifies the emailed code. Staff are added afterwards in
   the admin dashboard; they don't register here. */
import { useState, type FormEvent } from "react";
import { SITE } from "@/lib/site";

type Step = "details" | "verify" | "done";

async function post(path: string, body: Record<string, unknown>) {
  const res = await fetch(`${SITE.apiUrl}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.success === false) throw new Error(json.message || "Something went wrong. Please try again.");
  return json;
}

export default function RegisterCompanyForm() {
  const [step, setStep] = useState<Step>("details");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  async function run(fn: () => Promise<void>) {
    setBusy(true);
    setError("");
    setInfo("");
    try {
      await fn();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  function onRegister(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (d.password !== d.confirmPassword) return setError("Passwords do not match.");
    run(async () => {
      await post("/auth/register", d);
      setEmail(d.email);
      setStep("verify");
    });
  }

  function onVerify(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const otp = String(new FormData(e.currentTarget).get("otp") || "").trim();
    run(async () => {
      await post("/auth/verify-email", { email, otp });
      setStep("done");
    });
  }

  if (step === "done") {
    return (
      <div className="card" role="status">
        <div>
          <h2 className="mt-0">Your company is ready</h2>
          <p>Sign in to the admin dashboard with <strong>{email}</strong> to add your staff and products. Your staff then sign in on the SnapNDesign app with the email and password you give them.</p>
          <div className="btn-row">
            <a className="btn btn--primary" href={`${SITE.dashboardUrl}/login`}>Open the admin dashboard</a>
          </div>
        </div>
      </div>
    );
  }

  if (step === "verify") {
    return (
      <form className="form card" onSubmit={onVerify}>
        <h2 className="mt-0" style={{ fontSize: "1.5rem" }}>Check your email</h2>
        <p>We sent a 6-digit code to <strong>{email}</strong>.</p>
        <div className="field">
          <label htmlFor="rc-otp">Verification code</label>
          <input id="rc-otp" name="otp" inputMode="numeric" autoComplete="one-time-code" pattern="\d{6}" maxLength={6} required />
        </div>
        {error && <p className="form-status is-error" role="alert">{error}</p>}
        {info && <p className="form-status" role="status">{info}</p>}
        <div className="btn-row">
          <button className="btn btn--primary" type="submit" disabled={busy}>{busy ? "Verifying…" : "Verify email"}</button>
          <button
            className="btn"
            type="button"
            disabled={busy}
            onClick={() => run(async () => { await post("/auth/resend-otp", { email }); setInfo("A new code is on its way."); })}
          >
            Send a new code
          </button>
        </div>
      </form>
    );
  }

  return (
    <form className="form card" onSubmit={onRegister}>
      <h2 className="mt-0" style={{ fontSize: "1.5rem" }}>Company details</h2>
      <div className="field">
        <label htmlFor="rc-company">Company name</label>
        <input id="rc-company" name="companyName" type="text" autoComplete="organization" required />
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="rc-first">Your first name</label>
          <input id="rc-first" name="firstName" type="text" autoComplete="given-name" required />
        </div>
        <div className="field">
          <label htmlFor="rc-last">Your last name</label>
          <input id="rc-last" name="lastName" type="text" autoComplete="family-name" required />
        </div>
      </div>
      <div className="field">
        <label htmlFor="rc-email">Work email</label>
        <input id="rc-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="rc-pass">Password <span className="hint">(at least 6 characters)</span></label>
          <input id="rc-pass" name="password" type="password" autoComplete="new-password" minLength={6} required />
        </div>
        <div className="field">
          <label htmlFor="rc-pass2">Confirm password</label>
          <input id="rc-pass2" name="confirmPassword" type="password" autoComplete="new-password" minLength={6} required />
        </div>
      </div>
      {error && <p className="form-status is-error" role="alert">{error}</p>}
      <div className="btn-row">
        <button className="btn btn--primary" type="submit" disabled={busy}>{busy ? "Creating…" : "Create company account"}</button>
      </div>
      <p className="small muted">Already registered? <a href={`${SITE.dashboardUrl}/login`}>Sign in to the dashboard</a>.</p>
    </form>
  );
}
