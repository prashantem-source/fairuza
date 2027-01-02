"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [identifier,setIdentifier]=useState("");
  const [password,setPassword]=useState("");
  const [notice,setNotice]=useState("");
  const [busy,setBusy]=useState(false);
  async function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault(); setBusy(true); setNotice("");
    try {
      const response=await fetch("/api/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({identifier,password})});
      const data=await response.json();
      if(response.ok){window.location.assign(data.redirect||"/app");return;}
      setNotice(data.error||"Login could not be completed.");
    } catch {setNotice("The login service could not be reached. Please try again.");}
    finally {setBusy(false);}
  }
  return <main className="auth-page">
    <Link className="brand" href="/"><img className="brand-logo auth-brand-logo" src="/fairuza-final-logo.webp" alt="FAIRUZA" /></Link>
    <section className="auth-card">
      <div className="section-kicker">WELCOME BACK</div>
      <h1>Sign in to<br/><span>your world.</span></h1>
      <p>Use the email address or verified mobile number associated with your FAIRUZA account.</p>
      <form onSubmit={submit}>
        <label htmlFor="identifier">Email or mobile number</label>
        <input className="auth-input" id="identifier" required autoComplete="username" value={identifier} onChange={e=>setIdentifier(e.target.value)} placeholder="Email or + country code mobile"/>
        <label htmlFor="password">Password</label>
        <input className="auth-input" id="password" type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Your password"/>
        <button className="primary-button auth-submit" type="submit" disabled={busy}>{busy?"Signing in…":"Log in"} <span>↗</span></button>
      </form>
      {notice && <p className="auth-notice" role="status">{notice}</p>}
      <p className="auth-switch">New to FAIRUZA? <Link href="/register">Create an account</Link></p>
      <Link className="back-link" href="/">← Back to FAIRUZA</Link>
    </section>
  </main>;
}
