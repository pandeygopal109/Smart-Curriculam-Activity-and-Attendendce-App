import { store } from "@/server/store";

export const runtime = "nodejs";

export async function GET(_: Request, context: { params: Promise<{ sid: string }> }) {
  const params = await context.params;
  const session = store.getSession(params.sid);
  if (!session) return new Response(JSON.stringify({ error: "not_found" }), { status: 404 });
  const roster = Object.values(session.roster);
  return new Response(
    JSON.stringify({ session: { ...session, roster } }),
    { headers: { "Content-Type": "application/json" } }
  );
}
