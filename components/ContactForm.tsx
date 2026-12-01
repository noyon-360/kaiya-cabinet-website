"use client";

/* Support form. With no endpoint configured (SITE.contactFormAction), it
   opens the visitor's email app with the message filled in. */
import { useState, type FormEvent } from "react";
import { Icon } from "@/components/ui";
import { SITE } from "@/lib/site";

const TOPICS = [
  "Login or verification code",
  "Password reset",
  "Room scan or AR measure",
  "Layouts, estimates or proposals",
  "Account deletion or privacy",
  "Something else",
];

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const endpoint = SITE.contactFormAction;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    if (endpoint) return; // real endpoint: let the browser post it
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body =
      `Name: ${d.get("name")}\nEmail: ${d.get("email")}\n` +
      (d.get("phone") ? `Phone: ${d.get("phone")}\n` : "") +
      `Topic: ${d.get("topic")}\n\n${d.get("message")}`;
    window.location.href =
      `mailto:${SITE.contactEmail}?subject=${encodeURIComponent(`SnapNDesign support: ${d.get("topic")}`)}` +
      `&body=${encodeURIComponent(body)}`;
    setStatus(`Your email app should open with your message ready to send. If it doesn't, email us at ${SITE.contactEmail}.`);
  }

  return (
    <form
      id="contact-form"
      className="form card"
      onSubmit={onSubmit}
      action={endpoint || `mailto:${SITE.contactEmail}`}
      method="post"
      encType={endpoint ? undefined : "text/plain"}
    >
      <h2 className="mt-0" style={{ fontSize: "1.5rem" }}>Send a message</h2>
      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-name">Name</label>
          <input id="cf-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="cf-email">Email</label>
          <input id="cf-email" name="email" type="email" autoComplete="email" required />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-phone">
            Phone <span className="hint">(optional)</span>
          </label>
          <input id="cf-phone" name="phone" type="tel" autoComplete="tel" />
        </div>
        <div className="field">
          <label htmlFor="cf-topic">Topic</label>
          <select id="cf-topic" name="topic" required>
            {TOPICS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="cf-message">Message</label>
        <textarea id="cf-message" name="message" required />
      </div>
      <div className="btn-row">
        <button className="btn btn--primary" type="submit">
          <Icon name="mail" />
          Send message
        </button>
      </div>
      <p className="form-note">
        {endpoint ? "We'll reply by email." : "This opens your email app with your message ready to send."} Please don&apos;t include passwords or verification codes.
      </p>
      <p className="form-status" role="status" aria-live="polite">
        {status}
      </p>
    </form>
  );
}
