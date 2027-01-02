"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

function VerifyForm() {
  const params = useSearchParams();
  const [email, setEmail] = useState(params.get("email") || "");
  const [emailCode, setEmailCode] = useState("");
  const [smsCode, setSmsCode] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setNotice("");
    try {
      const response = await fetch("/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, emailCode, smsCode }),
      });
      const data = await response.json();
      setNotice(data.message || data.error || "Verification could not be completed.");
    } catch {
      setNotice("The verification service could not be reached. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return <main className="auth-page">
    <Link className="brand" href="/"><img className="brand-logo auth-brand-logo" src="/fairuza-final-logo.webp" alt="FAIRUZA" /></Link>
    <section className="auth-card">
      <div className="section-kicker">SECURE ACCOUNT ACTIVATION</div>
      <h1>Verify your<br/><span>FAIRUZA account.</span></h1>
      <p>Enter the six-digit codes sent to your email address and mobile number. Both codes are required to activate your account.</p>
      <form onSubmit={submit}>
        <label htmlFor="email">Email address</label>
        <input className="auth-input" id="email" type="email" autoComplete="email" required value={email} onChange={event => setEmail(event.target.value)} />
        <label htmlFor="emailCode">Email verification code</label>
        <input className="auth-input" id="emailCode" inputMode="numeric" pattern="[0-9]{6}" minLength={6} maxLength={6} required value={emailCode} onChange={event => setEmailCode(event.target.value.replace(/[^0-9]/g, "").slice(0, 6))} placeholder="6-digit email code" />
        <label htmlFor="smsCode">SMS verification code</label>
        <input className="auth-input" id="smsCode" inputMode="numeric" pattern="[0-9]{6}" minLength={6} maxLength={6} required value={smsCode} onChange={event => setSmsCode(event.target.value.replace(/[^0-9]/g, "").slice(0, 6))} placeholder="6-digit SMS code" />
        <button className="primary-button auth-submit" type="submit" disabled={busy}>{busy ? "Verifying…" : "Verify and activate account"} <span>↗</span></button>
      </form>
      {notice && <p className="auth-notice" role="status">{notice}</p>}
      <p className="auth-legal">Codes expire after 10 minutes. Never share your verification codes with anyone.</p>
      <p className="auth-switch">Need to start again? <Link href="/register">Return to registration</Link></p>
      <Link className="back-link" href="/">← Back to FAIRUZA</Link>
    </section>
  </main>;
}

export default function VerifyPage() {
  return <Suspense fallback={<main className="auth-page"><section className="auth-card">Loading verification…</section></main>}><VerifyForm /></Suspense>;
}
