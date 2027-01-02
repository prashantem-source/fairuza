import { NextResponse } from "next/server";
import { pool, SESSION_COOKIE, hashSessionToken, newSessionToken, verifyPassword } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const identifier = typeof body?.identifier === "string" ? body.identifier.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  if (!identifier || !password || identifier.length > 320 || password.length > 128) {
    return NextResponse.json({ error: "Enter your email or mobile number and password." }, { status: 400 });
  }
  if (!process.env.DATABASE_URL) return NextResponse.json({ error: "Login service is not configured." }, { status: 503 });
  try {
    const result = await pool.query(
      "SELECT u.id,u.password_hash,u.status,u.email_verified_at,u.phone_verified_at FROM users u WHERE lower(u.email)=lower($1) OR u.phone_e164=$1 LIMIT 1",
      [identifier],
    );
    const user = result.rows[0];
    const valid = user && user.status === "active" && user.email_verified_at && user.phone_verified_at
      ? await verifyPassword(password, user.password_hash) : false;
    if (!valid) return NextResponse.json({ error: "The login details are incorrect or the account is not yet verified." }, { status: 401 });

    const token = newSessionToken();
    const tokenHash = hashSessionToken(token);
    const userAgent = request.headers.get("user-agent")?.slice(0, 500) || null;
    await pool.query(
      "INSERT INTO auth_sessions(user_id,token_hash,expires_at,user_agent) VALUES($1,$2,now()+interval '30 days',$3)",
      [user.id, tokenHash, userAgent],
    );
    const response = NextResponse.json({ message: "Signed in successfully.", redirect: "/app" });
    response.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax",
      path: "/", maxAge: 60 * 60 * 24 * 30,
    });
    await pool.query(
      "INSERT INTO security_events(user_id,event_type,detail) VALUES($1,'login_success',jsonb_build_object('method','password'))",
      [user.id],
    );
    return response;
  } catch (error) {
    console.error("FAIRUZA login error", error);
    return NextResponse.json({ error: "Login could not be completed right now." }, { status: 500 });
  }
}
