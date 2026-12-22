import { createHmac, timingSafeEqual } from "node:crypto";

export function familyToken() {
  return createHmac("sha256", process.env.SESSION_SECRET!).update("family-share").digest("hex").slice(0, 32);
}

export function validFamilyToken(token: string) {
  const a = Buffer.from(token);
  const b = Buffer.from(familyToken());
  return a.length === b.length && timingSafeEqual(a, b);
}
