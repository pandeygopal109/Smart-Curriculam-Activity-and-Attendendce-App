import TeacherSessionClient from "./TeacherSessionClient";

export default async function TeacherSessionPage({ params }: { params: Promise<{ sid: string }> }) {
  const { sid } = await params;
  return <TeacherSessionClient sid={sid} />;
}
