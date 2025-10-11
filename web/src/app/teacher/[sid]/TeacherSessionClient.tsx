"use client";
import useSWR from "swr";
import { useCallback, useEffect, useMemo, useState } from "react";
import QRCode from "react-qr-code";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function TeacherSessionClient({ sid }: { sid: string }) {
  const { data } = useSWR(`/api/sessions/${sid}`, fetcher, { refreshInterval: 10000 });
  const [token, setToken] = useState<string | null>(null);

  const refreshToken = useCallback(async () => {
    const res = await fetch(`/api/sessions/${sid}/qr`);
    const json = await res.json();
    setToken(json.token);
  }, [sid]);

  useEffect(() => {
    void refreshToken();
    const id = setInterval(refreshToken, 15000);
    return () => clearInterval(id);
  }, [refreshToken]);

  const roster = useMemo(() => data?.session?.roster ?? [], [data]);

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Session {sid}</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-4 border rounded flex flex-col items-center justify-center">
          <div className="mb-2 text-sm text-gray-600">Scan to Check In</div>
          {token ? (
            <div className="bg-white p-4">
              <QRCode value={token} size={220} />
            </div>
          ) : (
            <div>Loading QR...</div>
          )}
        </div>
        <div className="p-4 border rounded">
          <div className="font-medium mb-2">Roster ({roster.length})</div>
          <ul className="space-y-2 max-h-80 overflow-auto">
            {roster.map((r: { studentId: string; name: string; checkedInAt: number }) => (
              <li key={r.studentId} className="flex items-center justify-between">
                <span className="font-mono">{r.studentId}</span>
                <span>{r.name}</span>
                <span className="text-xs text-gray-600">{new Date(r.checkedInAt).toLocaleTimeString()}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
