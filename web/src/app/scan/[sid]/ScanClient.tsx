"use client";
import { Scanner } from "@yudiel/react-qr-scanner";
import { useRef, useState } from "react";

export default function ScanClient({ sid }: { sid: string }) {
  const [name, setName] = useState("Alice");
  const [studentId, setStudentId] = useState("S001");
  const [status, setStatus] = useState<string | null>(null);
  const lastTokenRef = useRef<string | null>(null);
  const cooldownRef = useRef<boolean>(false);

  async function checkIn(token: string) {
    setStatus("Submitting...");
    try {
      const res = await fetch(`/api/sessions/${sid}/check-in`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, name, studentId, deviceId: "web" }),
      });
      const json = await res.json();
      if (res.ok) setStatus("Checked in ✅");
      else setStatus(json.error || "Error");
    } catch {
      setStatus("Network error");
    }
  }

  function handleScan(results: Array<{ rawValue: string }>) {
    const token = results?.[0]?.rawValue;
    if (!token) return;
    if (cooldownRef.current) return;
    if (lastTokenRef.current === token) return;
    lastTokenRef.current = token;
    cooldownRef.current = true;
    setTimeout(() => {
      cooldownRef.current = false;
    }, 1500);
    void checkIn(token);
  }

  function handleError(error: unknown) {
    if (error instanceof Error) setStatus(error.message);
    else setStatus("Scan error");
  }

  return (
    <div className="max-w-xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Student Scanner</h1>
      <div className="grid gap-2">
        <input className="border p-2 rounded" value={studentId} onChange={(e) => setStudentId(e.target.value)} placeholder="Student ID" />
        <input className="border p-2 rounded" value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />
      </div>
      <div className="rounded overflow-hidden border">
        <Scanner
          onScan={handleScan}
          onError={handleError}
          constraints={{ facingMode: { ideal: "environment" } }}
          scanDelay={500}
        />
      </div>
      {status && <div className="text-sm">{status}</div>}
    </div>
  );
}
