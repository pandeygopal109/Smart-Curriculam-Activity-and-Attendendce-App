"use client";
import { useEffect, useState } from "react";

type R = { studentId: string; name: string; checkedInAt: number };
export default function KioskClient({ sid }: { sid: string }) {
  const [roster, setRoster] = useState<R[]>([]);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const es = new EventSource(`/api/sessions/${sid}/events`);
    es.onmessage = (e) => {
      try {
        const data = JSON.parse(e.data);
        if (data.type === "roster") {
          setRoster(data.roster);
          setCount(data.counts.total);
        }
      } catch {}
    };
    return () => es.close();
  }, [sid]);

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Classroom Roster</h1>
        <div className="text-xl">Checked in: {count}</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {roster.map((r) => (
          <div key={r.studentId} className="bg-white text-black rounded p-4">
            <div className="font-semibold">{r.name}</div>
            <div className="text-sm text-gray-600">{r.studentId}</div>
            <div className="text-xs">{new Date(r.checkedInAt).toLocaleTimeString()}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
