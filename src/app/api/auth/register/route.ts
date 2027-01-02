import { createHmac, randomBytes, randomInt, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { NextResponse } from "next/server";
import { Pool } from "pg";

export const runtime = "nodejs";
const scrypt = promisify(scryptCb);
const globalForPool = globalThis as typeof globalThis & { fairuzaPool?: Pool };
const pool = globalForPool.fairuzaPool ?? new Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.DATABASE_URL?.includes("neon.tech") ? { rejectUnauthorized: false } : undefined, max: 5 });
if (process.env.NODE_ENV !== "production") globalForPool.fairuzaPool = pool;

function hash(value: string) {
  return createHmac("sha256", process.env.OTP_SECRET || "").update(value).digest("hex");
}
async function passwordHash(password: string) {
  const salt = randomBytes(16);
  const derived = await scrypt(password, salt, 64) as Buffer;
  return `scrypt:${salt.toString("hex")}:${derived.toString("hex")}`;
}
function validEmail(value: string) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 320; }
function validPhone(value: string) { return /^\+[1-9][0-9]{7,14}$/.test(value); }
async function sendEmail(to: string, code: string) {
  const key = process.env.RESEND_API_KEY, from = process.env.EMAIL_FROM;
  if (!key || !from) throw new Error("Email verification provider is not configured.");
  const response = await fetch("https://api.resend.com/emails", { method:"POST", headers:{Authorization:`Bearer ${key}`,"Content-Type":"application/json"}, body:JSON.stringify({from,to,subject:"Your FAIRUZA verification code",text:`Your FAIRUZA verification code is ${code}. It expires in 10 minutes.`}) });
  if (!response.ok) throw new Error("Email verification delivery failed.");
}
async function sendSms(to: string, code: string) {
  const sid = process.env.TWILIO_ACCOUNT_SID, token = process.env.TWILIO_AUTH_TOKEN, from = process.env.TWILIO_PHONE_NUMBER;
  if (!sid || !token || !from) throw new Error("SMS verification provider is not configured.");
  const body = new URLSearchParams({To:to,From:from,Body:`Your FAIRUZA verification code is ${code}. It expires in 10 minutes.`});
  const auth = Buffer.from(`${sid}:${token}`).toString("base64");
  const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {method:"POST",headers:{Authorization:`Basic ${auth}`,"Content-Type":"application/x-www-form-urlencoded"},body});
  if (!response.ok) throw new Error("SMS verification delivery failed.");
}
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({error:"Invalid request."},{status:400});
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const username = typeof body.username === "string" ? body.username.trim() : "";
  const displayName = typeof body.displayName === "string" ? body.displayName.trim() : "";
  const dob = typeof body.dateOfBirth === "string" ? body.dateOfBirth : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!validEmail(email) || !validPhone(phone) || !/^[a-zA-Z0-9_.]{3,30}$/.test(username) || displayName.length < 1 || displayName.length > 80 || password.length < 10 || password.length > 128 || !/^\d{4}-\d{2}-\d{2}$/.test(dob)) return NextResponse.json({error:"Check your details. Use a valid email, international mobile number, username, date of birth and a password of 10–128 characters."},{status:400});
  const date = new Date(`${dob}T00:00:00.000Z`);
  const cutoff = new Date(); cutoff.setUTCFullYear(cutoff.getUTCFullYear()-18);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0,10)!==dob || date>cutoff) return NextResponse.json({error:"You must be at least 18 years old to register."},{status:400});
  if (!process.env.DATABASE_URL || !process.env.OTP_SECRET) return NextResponse.json({error:"Account service is not configured yet. No account was created."},{status:503});
  if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM || !process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN || !process.env.TWILIO_PHONE_NUMBER) return NextResponse.json({error:"Email and SMS verification providers must both be configured before registration can be activated."},{status:503});
  const emailCode = String(randomInt(100000,1000000)), smsCode = String(randomInt(100000,1000000));
  const client = await pool.connect();
  let userId: string | undefined;
  try {
    await client.query("BEGIN");
    const pHash = await passwordHash(password);
    const inserted = await client.query("INSERT INTO users(email,phone_e164,password_hash,date_of_birth) VALUES($1,$2,$3,$4) RETURNING id",[email,phone,pHash,dob]);
    userId = inserted.rows[0].id;
    await client.query("INSERT INTO profiles(user_id,username,display_name) VALUES($1,$2,$3)",[userId,username,displayName]);
    await client.query("INSERT INTO verification_challenges(user_id,channel,code_hash,expires_at) VALUES($1,'email',$2,now()+interval '10 minutes'),($1,'sms',$3,now()+interval '10 minutes')",[userId,hash(emailCode),hash(smsCode)]);
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    const code = (error as {code?:string})?.code;
    if (code==="23505") return NextResponse.json({error:"That email, mobile number or username is already registered."},{status:409});
    console.error("FAIRUZA registration database error",error);
    return NextResponse.json({error:"Unable to create the account right now."},{status:500});
  } finally { client.release(); }
  try {
    await Promise.all([sendEmail(email,emailCode),sendSms(phone,smsCode)]);
  } catch (error) {
    await pool.query("DELETE FROM users WHERE id=$1 AND status='pending_verification'",[userId]);
    return NextResponse.json({error:(error as Error).message+" No active account was created. Please contact support if a code was delivered."},{status:503});
  }
  return NextResponse.json({message:"Verification codes sent to your email and mobile. Verify both to activate your account."},{status:201});
}
