"use client";

import Link from "next/link";

import { useState } from "react";

export default function LoginPage() {
  const [identifier,setIdentifier]=useState("");
  const [password,setPassword]=useState("");
  const [notice,setNotice]=useState("");
  function submit(e:React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    setNotice("Login service is not connected yet. No credentials have been sent or stored.");
  }
  return <main className="auth-page">
    <Link className="brand" href="/"><img className="brand-logo auth-brand-logo" src="/fairuza-final-logo.webp" alt="FAIRUZA" /></Link>
    <section className="auth-card">
      <div className="section-kicker">WELCOME BACK</div>
      <h1>Sign in to<br/><span>your world.</span></h1>
      <p>Use the email address or verified mobile number associated with your FAIRUZA account.</p>
      <form onSubmit={submit}>
        <label htmlFor="identifier">Email or mobile number</label>
        <input className="auth-input" id="identifier" required value={identifier} onChange={e=>setIdentifier(e.target.value)} placeholder="Email or + country code mobile"/>
        <label htmlFor="password">Password</label>
        <input className="auth-input" id="password" type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Your password"/>
        <button className="primary-button auth-submit" type="submit">Log in <span>↗</span></button>
      </form>
      {notice && <p className="auth-notice" role="status">{notice}</p>}
      <p className="auth-switch">New to FAIRUZA? <Link href="/register">Create an account</Link></p>
      <Link className="back-link" href="/">← Back to FAIRUZA</Link>
    </section>
  </main>;
}
