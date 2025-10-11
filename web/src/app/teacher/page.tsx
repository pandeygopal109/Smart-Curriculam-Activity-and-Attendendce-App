"use client";
import { useState } from "react";

export default function TeacherHome() {
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [course, setCourse] = useState("CS101");
  const [teacher, setTeacher] = useState("Dr. Smith");
  const [room, setRoom] = useState("A-101");

  async function createSession() {
    setLoading(true);
    try {
      const res = await fetch("/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ course, teacher, room }),
      });
      const json = await res.json();
      setSessionId(json.session.sessionId);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Teacher Console</h1>
      <div className="grid gap-3">
        <input className="border p-2 rounded" value={course} onChange={(e) => setCourse(e.target.value)} placeholder="Course" />
        <input className="border p-2 rounded" value={teacher} onChange={(e) => setTeacher(e.target.value)} placeholder="Teacher" />
        <input className="border p-2 rounded" value={room} onChange={(e) => setRoom(e.target.value)} placeholder="Room" />
        <button onClick={createSession} disabled={loading} className="bg-black text-white px-4 py-2 rounded">
          {loading ? "Creating..." : "Create Session"}
        </button>
      </div>
      {sessionId && (
        <div className="space-y-2">
          <p>Session created: <span className="font-mono">{sessionId}</span></p>
          <div className="flex gap-4">
            <a href={`/teacher/${sessionId}`} className="underline text-blue-600">Open Session</a>
            <a href={`/kiosk/${sessionId}`} className="underline text-blue-600">Open Classroom Screen</a>
            <a href={`/scan/${sessionId}`} className="underline text-blue-600">Open Scanner</a>
          </div>
        </div>
      )}
    </div>
  );
}
