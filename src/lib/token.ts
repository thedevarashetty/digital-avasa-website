import "server-only";
import { createHmac, timingSafeEqual } from "crypto";

/**
 * Short signed tokens for gated downloads. Issued only after a lead form is submitted.
 * Set BROCHURE_SECRET in the hosting environment (any long random string).
 */
const DAY = 86_400_000;

function secret() {
  const s = process.env.BROCHURE_SECRET;
  if (s) return s;
  if (process.env.NODE_ENV !== "production") return "dev-only-secret";
  return null;
}

export function issueToken(days = 30): string | null {
  const key = secret();
  if (!key) return null;
  const exp = Date.now() + days * DAY;
  const sig = createHmac("sha256", key).update(String(exp)).digest("base64url");
  return `${exp}.${sig}`;
}

export function verifyToken(token: string | null): boolean {
  const key = secret();
  if (!key || !token) return false;
  const [exp, sig] = token.split(".");
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const good = createHmac("sha256", key).update(exp).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(good);
  return a.length === b.length && timingSafeEqual(a, b);
}
