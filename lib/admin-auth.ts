// Edge-runtime-safe (uses Web Crypto, not Node's `crypto` module) so it can be
// imported from both middleware.ts and our Node API routes.

export const ADMIN_COOKIE_NAME = "wj_admin_session";

async function getKey(secret: string) {
  const enc = new TextEncoder();
  return crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

function bufferToHex(buffer: ArrayBuffer) {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Generates a deterministic session token derived from the admin password +
 * session secret. We never store the raw password in the cookie.
 */
export async function generateAdminSessionToken(): Promise<string> {
  const secret = process.env.ADMIN_SESSION_SECRET || "fallback-dev-secret";
  const password = process.env.ADMIN_PASSWORD || "";
  const key = await getKey(secret);
  const enc = new TextEncoder();
  const signature = await crypto.subtle.sign("HMAC", key, enc.encode(password));
  return bufferToHex(signature);
}

export async function isValidAdminSession(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const expected = await generateAdminSessionToken();
  return token === expected;
}
