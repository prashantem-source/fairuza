import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { Pool } from "pg";

const scrypt = promisify(scryptCallback);
const globalForPool = globalThis as typeof globalThis & { fairuzaAuthPool?: Pool };
export const pool = globalForPool.fairuzaAuthPool ?? new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL?.includes("neon.tech") ? { rejectUnauthorized: false } : undefined,
  max: 5,
});
if (process.env.NODE_ENV !== "production") globalForPool.fairuzaAuthPool = pool;

export const SESSION_COOKIE = "fairuza_session";
export function hashSessionToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}
export async function verifyPassword(password: string, stored: string) {
  const [scheme, saltHex, keyHex] = stored.split(":");
  if (scheme !== "scrypt" || !/^[a-f0-9]{32}$/i.test(saltHex || "") || !/^[a-f0-9]{128}$/i.test(keyHex || "")) return false;
  const expected = Buffer.from(keyHex, "hex");
  const actual = await scrypt(password, Buffer.from(saltHex, "hex"), expected.length) as Buffer;
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
export async function currentUser() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token || !process.env.DATABASE_URL) return null;
  const result = await pool.query(
    "SELECT u.id, u.email, p.username, p.display_name, p.visibility FROM auth_sessions s JOIN users u ON u.id=s.user_id JOIN profiles p ON p.user_id=u.id WHERE s.token_hash=$1 AND s.revoked_at IS NULL AND s.expires_at>now() AND u.status='active' LIMIT 1",
    [hashSessionToken(token)],
  );
  return result.rows[0] ?? null;
}
export function newSessionToken() {
  return randomBytes(32).toString("base64url");
}
