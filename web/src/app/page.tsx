import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Attendance MVP</h1>
      <div className="space-x-4">
        <Link href="/teacher" className="underline text-blue-600">Teacher Console</Link>
        <Link href="/login" className="underline text-blue-600">Login (stub)</Link>
      </div>
    </div>
  );
}
