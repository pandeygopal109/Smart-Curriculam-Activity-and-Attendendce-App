import { z } from "zod";
import { store } from "@/server/store";
import { CreateSessionRequest } from "@/lib/types";

export const runtime = "nodejs";

const schema = z.object({
  course: z.string().min(1),
  teacher: z.string().min(1),
  room: z.string().optional(),
  startTime: z.number().optional(),
});

export async function POST(req: Request) {
  const json = (await req.json()) as CreateSessionRequest;
  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    return new Response(JSON.stringify({ error: parsed.error.flatten() }), { status: 400 });
  }
  const { course, teacher, room, startTime } = parsed.data;
  const session = store.createSession({
    course,
    teacher,
    room,
    startTime: startTime ?? Date.now(),
  });
  return new Response(JSON.stringify({ session }), { headers: { "Content-Type": "application/json" } });
}
