import { issueQrToken } from "@/server/qr";
import { store } from "@/server/store";

export const runtime = "nodejs";

export async function GET(_: Request, context: { params: Promise<{ sid: string }> }) {
  const params = await context.params;
  const session = store.getSession(params.sid);
  if (!session) return new Response(JSON.stringify({ error: "not_found" }), { status: 404 });
  const token = await issueQrToken(session.sessionId, 20);
  return new Response(JSON.stringify({ token }), { headers: { "Content-Type": "application/json" } });
}
