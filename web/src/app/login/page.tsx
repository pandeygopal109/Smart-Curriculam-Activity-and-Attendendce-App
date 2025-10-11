"use client";
import { useEffect, useState } from "react";

export default function Login() {
  const [role, setRole] = useState("teacher");
  const [name, setName] = useState("");

  useEffect(() => {
    // hydrate from localStorage
    const saved = localStorage.getItem("demoUser");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setRole(parsed.role || "teacher");
        setName(parsed.name || "");
      } catch {}
    }
  }, []);

  function save() {
    localStorage.setItem("demoUser", JSON.stringify({ role, name }));
    window.location.href = role === "teacher" ? "/teacher" : "/";
  }

  return (
    <div className="max-w-md mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Select Role</h1>
      <div className="grid gap-2">
        <select className="border p-2 rounded" value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="teacher">Teacher</option>
          <option value="student">Student</option>
        </select>
        <input className="border p-2 rounded" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
        <button onClick={save} className="bg-black text-white px-4 py-2 rounded">Continue</button>
      </div>
    </div>
  );
}
