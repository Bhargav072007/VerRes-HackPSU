import { MarginProgress, SampleProgress } from "@/components/referees-margin/progress";
import { isRecordedReview } from "@/lib/recorded-review";

export default async function CheckPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return isRecordedReview(id) ? <SampleProgress key={id} id={id} /> : <MarginProgress key={id} id={id} />;
}
