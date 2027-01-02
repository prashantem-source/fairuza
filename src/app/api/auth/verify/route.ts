import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { Pool } from "pg";

export const runtime = "nodejs";
const globalForPool = globalThis as typeof globalThis & { fairuzaVerifyPool?: Pool };
const pool = globalForPool.fairuzaVerifyPool ?? new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL?.includes("neon.tech") ? { rejectUnauthorized: false } : undefined,
  max: 5,
});
if (process.env.NODE_ENV !== "production") globalForPool.fairuzaVerifyPool = pool;

function digest(value: string) {
  return createHmac("sha256", process.env.OTP_SECRET || "").update(value).digest();
}
function matches(code: string, storedHex: string) {
  if (!/^[0-9]{6}$/.test(code) || !/^[a-f0-9]{64}$/i.test(storedHex)) return false;
  const expected = Buffer.from(storedHex, "hex");
  const actual = digest(code);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const emailCode = typeof body?.emailCode === "string" ? body.emailCode.trim() : "";
  const smsCode = typeof body?.smsCode === "string" ? body.smsCode.trim() : "";
  if (!email || !/^[0-9]{6}$/.test(emailCode) || !/^[0-9]{6}$/.test(smsCode)) {
    return NextResponse.json({ error: "Enter your email and both six-digit verification codes." }, { status: 400 });
  }
  if (!process.env.DATABASE_URL || !process.env.OTP_SECRET) {
    return NextResponse.json({ error: "Verification service is not configured." }, { status: 503 });
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const found = await client.query(
      "SELECT id,email_verified_at,phone_verified_at,status FROM users WHERE email=$1 FOR UPDATE",
      [email],
    );
    if (!found.rowCount) {
      await client.query("ROLLBACK");
      return NextResponse.json({ error: "No pending account was found for that email." }, { status: 404 });
    }
    const user = found.rows[0];
    if (user.status !== "pending_verification") {
      await client.query("ROLLBACK");
      return NextResponse.json({ error: "This account is not awaiting verification." }, { status: 409 });
    }

    const challenges = await client.query(
      "SELECT id,channel,code_hash,attempt_count FROM verification_challenges WHERE user_id=$1 AND purpose='signup' AND consumed_at IS NULL AND expires_at>now() AND attempt_count<10 ORDER BY created_at DESC",
      [user.id],
    );
    const emailChallenge = challenges.rows.find((row: {channel:string}) => row.channel === "email");
    const smsChallenge = challenges.rows.find((row: {channel:string}) => row.channel === "sms");
    if (!emailChallenge || !smsChallenge) {
      await client.query("ROLLBACK");
      return NextResponse.json({ error: "A verification code has expired or is no longer available. Please register again or contact support." }, { status: 410 });
    }

    const emailOk = matches(emailCode, emailChallenge.code_hash);
    const smsOk = matches(smsCode, smsChallenge.code_hash);
    if (!emailOk || !smsOk) {
      await client.query(
        "UPDATE verification_challenges SET attempt_count=LEAST(attempt_count+1,10) WHERE id=ANY($1::uuid[])",
        [[emailChallenge.id, smsChallenge.id]],
      );
      await client.query("COMMIT");
      return NextResponse.json({ error: "One or both codes are incorrect. Check the codes and try again." }, { status: 400 });
    }

    await client.query(
      "UPDATE verification_challenges SET consumed_at=now() WHERE id=ANY($1::uuid[])",
      [[emailChallenge.id, smsChallenge.id]],
    );
    await client.query(
      "UPDATE users SET email_verified_at=COALESCE(email_verified_at,now()), phone_verified_at=COALESCE(phone_verified_at,now()), status='active', updated_at=now() WHERE id=$1",
      [user.id],
    );
    await client.query(
      "INSERT INTO security_events(user_id,event_type,detail) VALUES($1,'account_verified',jsonb_build_object('channels',jsonb_build_array('email','sms')))",
      [user.id],
    );
    await client.query("COMMIT");
    return NextResponse.json({ message: "Your email and mobile are verified. Your FAIRUZA account is now active." });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("FAIRUZA verification error", error);
    return NextResponse.json({ error: "Verification could not be completed right now." }, { status: 500 });
  } finally {
    client.release();
  }
}
