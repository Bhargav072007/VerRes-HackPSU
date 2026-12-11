// Bundled demonstrations are distinct from user-submitted jobs.
export const recordedReviews = {
  "sample-paper3": ["Planted problems", "Sample test draft · with deliberately planted problems"],
  "sample-paper1": ["Attention Is All You Need", "Test trace · Vaswani et al. 2017"],
  "sample-paper2": ["Cites a retracted paper", "Recorded sample · retraction trace"],
} as const;

export type RecordedReviewId = keyof typeof recordedReviews;
export function isRecordedReview(id: string): id is RecordedReviewId {
  return Object.hasOwn(recordedReviews, id);
}

const snapshotLoaders = {
  "sample-paper2": () => import("@/tests/fixtures/prod/paper2-job.json"),
  "sample-paper3": () => import("@/tests/fixtures/prod/paper3-job.json"),
};

export async function loadRecordedReview(id: RecordedReviewId, signal: AbortSignal) {
  if (id !== "sample-paper1") {
    const { default: snapshot } = await snapshotLoaders[id]();
    return { snapshot, events: snapshot.events as unknown[] };
  }
  const response = await fetch("/fixtures/events/paper1.jsonl", { signal });
  if (!response.ok) throw new Error("Sample trace unavailable");
  const events = (await response.text()).trim().split("\n").map(line => JSON.parse(line));
  return { snapshot: undefined, events };
}
