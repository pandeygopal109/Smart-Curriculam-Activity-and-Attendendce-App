import { SignJWT, jwtVerify } from "jose";

const SECRET = process.env.ATTENDANCE_SECRET || "dev-secret-change-me";
const secretKey = new TextEncoder().encode(SECRET);

export type QrPayload = {
  sid: string;
  n: string; // nonce
  iat?: number;
  exp?: number;
};

export async function issueQrToken(sessionId: string, ttlSeconds = 20): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const nonce = Math.random().toString(36).slice(2);
  const token = await new SignJWT({ sid: sessionId, n: nonce } as QrPayload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt(now)
    .setExpirationTime(now + ttlSeconds)
    .sign(secretKey);
  return token;
}

export async function verifyQrToken(token: string): Promise<QrPayload | null> {
  try {
    const { payload } = await jwtVerify(token, secretKey, { algorithms: ["HS256"] });
    const { sid, n, iat, exp } = payload as unknown as QrPayload;
    if (typeof sid !== "string" || typeof n !== "string") return null;
    return { sid, n, iat, exp };
  } catch {
    return null;
  }
}
