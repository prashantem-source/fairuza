"use client";

import Link from "next/link";

import { useState } from "react";

export default function RegisterPage() {
  const [email,setEmail]=useState("");
  const [phone,setPhone]=useState("");
  const [password,setPassword]=useState("");
  const [confirm,setConfirm]=useState("");
  const [notice,setNotice]=useState("");

  function submit(e:React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if(password.length<10){setNotice("Use a password with at least 10 characters.");return;}
    if(password!==confirm){setNotice("Your passwords do not match.");return;}
    setNotice("Registration service is not connected yet. Your details have not been submitted or stored.");
  }

  return <main className="auth-page">
    <Link className="brand" href="/"><span className="brand-mark">F</span><span>FAIRUZA</span></Link>
    <section className="auth-card">
      <div className="section-kicker">CREATE YOUR ACCOUNT</div>
      <h1>Your world<br/><span>starts here.</span></h1>
      <p>Register with both your email address and mobile number. We’ll verify both before activating your account.</p>
      <form onSubmit={submit}>
        <label htmlFor="email">Email address</label>
        <input className="auth-input" id="email" type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/>
        <label htmlFor="phone">Mobile number</label>
        <input className="auth-input" id="phone" type="tel" autoComplete="tel" required value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+ country code and mobile number"/>
        <label htmlFor="password">Create password</label>
        <input className="auth-input" id="password" type="password" autoComplete="new-password" minLength={10} required value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 10 characters"/>
        <label htmlFor="confirm">Confirm password</label>
        <input className="auth-input" id="confirm" type="password" autoComplete="new-password" required value={confirm} onChange={e=>setConfirm(e.target.value)} placeholder="Enter your password again"/>
        <button className="primary-button auth-submit" type="submit">Create account <span>↗</span></button>
      </form>
      {notice && <p className="auth-notice" role="status">{notice}</p>}
      <p className="auth-legal">By continuing, you agree to FAIRUZA’s Terms and Privacy Policy. Email and mobile verification will both be required.</p>
      <p className="auth-switch">Already have an account? <Link href="/login">Log in</Link></p>
      <Link className="back-link" href="/">← Back to FAIRUZA</Link>
    </section>
  </main>;
}
