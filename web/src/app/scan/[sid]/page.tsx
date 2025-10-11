import ScanClient from "./ScanClient";

export default async function ScanPage({ params }: { params: Promise<{ sid: string }> }) {
  const { sid } = await params;
  return <ScanClient sid={sid} />;
}
