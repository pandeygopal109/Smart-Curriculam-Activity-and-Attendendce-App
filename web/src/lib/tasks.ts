export type Task = {
  id: string;
  title: string;
  minutes: number;
  tags: string[];
  description?: string;
};

export const TASK_CATALOG: Task[] = [
  { id: "t1", title: "Review lecture notes", minutes: 15, tags: ["study", "reflection"] },
  { id: "t2", title: "Practice 5 MCQs", minutes: 10, tags: ["practice", "cs101"] },
  { id: "t3", title: "Write summary paragraph", minutes: 15, tags: ["writing", "reflection"] },
  { id: "t4", title: "Flashcards: key terms", minutes: 12, tags: ["memory", "cs101"] },
];

export function suggestTasks(params: { course?: string; minutesAvailable: number; maxTasks?: number }) {
  const maxTasks = params.maxTasks ?? 3;
  const filtered = TASK_CATALOG.filter((t) => {
    if (!params.course) return true;
    return t.tags.includes(params.course.toLowerCase());
  });
  const byTime = filtered
    .filter((t) => t.minutes <= params.minutesAvailable)
    .sort((a, b) => a.minutes - b.minutes);
  return byTime.slice(0, maxTasks);
}
