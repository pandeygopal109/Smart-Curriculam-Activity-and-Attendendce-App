"use client";
import useSWR from "swr";

type Task = { id: string; title: string; minutes: number; tags: string[] };
const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function TasksClient({ sid }: { sid: string }) {
  const { data, isLoading } = useSWR<{ tasks: Task[] }>(`/api/sessions/${sid}/tasks`, fetcher, { refreshInterval: 60000 });
  const tasks = data?.tasks ?? [];
  return (
    <div className="max-w-xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Suggested Tasks</h1>
      {isLoading && <div>Loading...</div>}
      <ul className="space-y-3">
        {tasks.map((t: Task) => (
          <li key={t.id} className="border p-3 rounded">
            <div className="font-medium">{t.title}</div>
            <div className="text-sm text-gray-600">{t.minutes} min · {t.tags.join(", ")}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
