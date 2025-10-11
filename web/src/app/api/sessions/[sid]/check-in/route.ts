import { verifyQrToken } from "@/server/qr";
import { store } from "@/server/store";
import { z } from "zod";

export const runtime = "nodejs";

const schema = z.object({
  token: z.string(),
  studentId: z.string().min(1),
  name: z.string().min(1),
  deviceId: z.string().optional(),
});

export async function POST(req: Request, context: { params: Promise<{ sid: string }> }) {
  const params = await context.params;
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return new Response(JSON.stringify({ error: parsed.error.flatten() }), { status: 400 });
  }
  const { token, studentId, name, deviceId } = parsed.data;
  const payload = await verifyQrToken(token);
  if (!payload || payload.sid !== params.sid) {
    return new Response(JSON.stringify({ error: "invalid_token" }), { status: 401 });
  }
  const now = Date.now();
  const attendance = { studentId, name, deviceId, checkedInAt: now };
  const result = store.upsertAttendance(params.sid, attendance);
  if (!result.session) {
    return new Response(JSON.stringify({ error: "session_not_found" }), { status: 404 });
  }
  return new Response(JSON.stringify({ ok: true, attendance }), { headers: { "Content-Type": "application/json" } });
}
