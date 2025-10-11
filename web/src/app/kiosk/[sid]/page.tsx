import KioskClient from "./KioskClient";

export default async function KioskPage({ params }: { params: Promise<{ sid: string }> }) {
  const { sid } = await params;
  return <KioskClient sid={sid} />;
}
