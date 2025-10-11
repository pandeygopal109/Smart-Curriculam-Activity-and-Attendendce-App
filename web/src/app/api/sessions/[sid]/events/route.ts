import { store } from "@/server/store";

export const runtime = "nodejs";

export async function GET(req: Request, context: { params: Promise<{ sid: string }> }) {
  const params = await context.params;
  const session = store.getSession(params.sid);
  if (!session) return new Response("not found", { status: 404 });

  const stream = new ReadableStream({
    start(controller) {
      const send = () => {
        const rosterArray = Object.values(session.roster).sort((a, b) => a.checkedInAt - b.checkedInAt);
        const data = JSON.stringify({ type: "roster", roster: rosterArray, counts: { total: rosterArray.length } });
        controller.enqueue(new TextEncoder().encode(`data: ${data}\n\n`));
      };
      const listener = () => send();
      // initial
      send();
      store.onRoster(session.sessionId, listener);
      req.signal.addEventListener("abort", () => {
        store.offRoster(session.sessionId, listener);
        controller.close();
      });
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
