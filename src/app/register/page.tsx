"use client";
import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
 const [email,setEmail]=useState(""); const [phone,setPhone]=useState("");
 const [username,setUsername]=useState(""); const [displayName,setDisplayName]=useState("");
 const [dateOfBirth,setDateOfBirth]=useState(""); const [password,setPassword]=useState("");
 const [confirm,setConfirm]=useState(""); const [notice,setNotice]=useState(""); const [busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent<HTMLFormElement>) {
  e.preventDefault(); setNotice("");
  if(password!==confirm){setNotice("Your passwords do not match.");return;}
  setBusy(true);
  try {
   const response=await fetch("/api/auth/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email,phone,username,displayName,dateOfBirth,password})});
   const data=await response.json(); if(response.ok){window.location.href="/verify?email="+encodeURIComponent(email);return;} setNotice(data.message||data.error||"Registration could not be completed.");
  } catch {setNotice("The registration service could not be reached. Please try again.");}
  finally {setBusy(false);}
 }
 return <main className="auth-page">
  <Link className="brand" href="/"><img className="brand-logo auth-brand-logo" src="/fairuza-final-logo.webp" alt="FAIRUZA" /></Link>
  <section className="auth-card">
   <div className="section-kicker">CREATE YOUR ACCOUNT</div><h1>Your world<br/><span>starts here.</span></h1>
   <p>Register with your email and mobile number. Both must be verified before activation. You must be at least 18.</p>
   <form onSubmit={submit}>
    <label htmlFor="displayName">Display name</label><input className="auth-input" id="displayName" required maxLength={80} value={displayName} onChange={e=>setDisplayName(e.target.value)} placeholder="Your name"/>
    <label htmlFor="username">Username</label><input className="auth-input" id="username" required minLength={3} maxLength={30} pattern="[A-Za-z0-9_.]{3,30}" value={username} onChange={e=>setUsername(e.target.value)} placeholder="Choose a unique username"/>
    <label htmlFor="email">Email address</label><input className="auth-input" id="email" type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/>
    <label htmlFor="phone">Mobile number</label><input className="auth-input" id="phone" type="tel" autoComplete="tel" required value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+ country code and mobile number"/>
    <label htmlFor="dateOfBirth">Date of birth</label><input className="auth-input" id="dateOfBirth" type="date" required value={dateOfBirth} onChange={e=>setDateOfBirth(e.target.value)}/>
    <label htmlFor="password">Create password</label><input className="auth-input" id="password" type="password" autoComplete="new-password" minLength={10} maxLength={128} required value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 10 characters"/>
    <label htmlFor="confirm">Confirm password</label><input className="auth-input" id="confirm" type="password" autoComplete="new-password" required value={confirm} onChange={e=>setConfirm(e.target.value)} placeholder="Enter your password again"/>
    <button className="primary-button auth-submit" type="submit" disabled={busy}>{busy?"Creating account…":"Create account"} <span>↗</span></button>
   </form>
   {notice&&<p className="auth-notice" role="status">{notice}</p>}
   <p className="auth-legal">Your account stays pending until email and mobile verification are complete. By continuing, you agree to FAIRUZA’s Terms and Privacy Policy.</p>
   <p className="auth-switch">Already have an account? <Link href="/login">Log in</Link></p><Link className="back-link" href="/">← Back to FAIRUZA</Link>
  </section>
 </main>;
}