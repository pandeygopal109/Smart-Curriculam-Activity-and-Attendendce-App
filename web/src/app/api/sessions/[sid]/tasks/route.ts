import { store } from "@/server/store";
import { suggestTasks } from "@/lib/tasks";

export const runtime = "nodejs";

export async function GET(_: Request, context: { params: Promise<{ sid: string }> }) {
  const params = await context.params;
  const session = store.getSession(params.sid);
  if (!session) return new Response(JSON.stringify({ error: "not_found" }), { status: 404 });
  const now = Date.now();
  const minutesAvailable = Math.max(10, Math.floor((now - session.startTime) / 60000));
  const tasks = suggestTasks({ course: session.course, minutesAvailable, maxTasks: 3 });
  return new Response(JSON.stringify({ tasks }), { headers: { "Content-Type": "application/json" } });
}
