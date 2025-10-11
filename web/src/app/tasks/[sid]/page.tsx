import TasksClient from "./TasksClient";

export default async function TasksPage({ params }: { params: Promise<{ sid: string }> }) {
  const { sid } = await params;
  return <TasksClient sid={sid} />;
}
