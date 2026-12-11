import assert from "node:assert/strict";
import test from "node:test";
import { isRecordedReview, loadRecordedReview } from "../lib/recorded-review";
import { loadReport, citationDisplayVerdict, verifiedEvidence } from "../lib/report";

test("the approved walkthrough opens the recorded BERT verdict and its verified abstract quote", async () => {
  const report = await loadReport("sample-paper3", new AbortController().signal);
  assert(report?.paper);
  const citation = report.paper.citations?.find(c => c.id === "c00003");
  assert(citation);
  assert.equal(citationDisplayVerdict(report, citation), "PARTIALLY_SUPPORTED");
  assert.match(verifiedEvidence(report, citation)[0]?.quote ?? "", /eleven natural language processing tasks/);
  assert.equal(report.sources?.find(s => s.reference_id === citation.reference_id)?.evidence_level, "ABSTRACT_ONLY");
  assert.equal(report.retractions?.find(r => r.reference_id === citation.reference_id)?.status, "UNKNOWN");
});

test("bundled sample IDs are explicit and retraction sample uses its own completed events", async () => {
  assert.equal(isRecordedReview("sample-paper2"), true);
  assert.equal(isRecordedReview("constructor"), false);
  assert.equal(isRecordedReview("live-job"), false);
  const signal = new AbortController().signal;
  const replay = await loadRecordedReview("sample-paper2", signal);
  assert(replay.events.some(e => (e as { type?: string }).type === "done"));
  const report = await loadReport("sample-paper2", signal);
  assert(report?.retractions?.some(r => r.status === "RETRACTED"));
});
