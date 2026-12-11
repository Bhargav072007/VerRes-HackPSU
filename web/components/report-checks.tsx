import { Check, CircleAlert, Minus, X } from "lucide-react";
import { informationalOutcomes } from "@/lib/review-outcome";
import { citationDisplayVerdict, type Report } from "@/lib/report";

export function ReportChecks({ report }: { report: Report }) {
  const refs = report.paper?.references ?? [], citations = report.paper?.citations ?? [];
  const rows = [
    ["Existence", "References traced to their records", refs.map(r => report.existence?.find(e => e.reference_id === r.id)?.status), ["VERIFIED", "VERIFIED_WITH_DISCREPANCIES"], ["NOT_FOUND", "DOI_MISMATCH"]],
    ["Retractions", "Retraction notices checked", refs.map(r => report.retractions?.find(e => e.reference_id === r.id)?.status), ["NONE"], ["RETRACTED"]],
    ["Claim support", "Claims compared with verified source quotes", citations.map(c => citationDisplayVerdict(report, c)), ["SUPPORTED", "BACKGROUND_CITATION", "METHOD_REFERENCE", "INFORMATIONAL_CITATION"], ["PARTIALLY_SUPPORTED", "NOT_SUPPORTED", "CONTRADICTED", "RETRACTED", "NOT_FOUND", "DOI_MISMATCH"]],
    ["Hidden text", "Extracted text inspected for hidden instructions", report.hidden_text?.length ? report.hidden_text.map(f => f.kind) : [report.stages?.some(s => s.stage === "hidden_text" && s.status === "COMPLETED") ? "PASSED" : undefined], ["PASSED"], ["PROMPT_INJECTION", "INVISIBLE_TEXT", "SUSPICIOUS_METADATA"]],
  ] as const;
  return <section aria-label="Checks summary" className="rm-check-ledger"><div className="rm-ledger-head"><h2 className="label">The checks</h2><span className="mono">with evidence</span></div>{rows.map(([label, description, statuses, pass, flags], i) => {
    const flagged = statuses.some(s => flags.some(f => f === s)) || label === "Hidden text" && !!report.hidden_text?.some(f => f.kind !== "CHECK_INCOMPLETE");
    const passed = !!statuses.length && statuses.every(s => pass.some(p => p === s));
    const informational = label === "Claim support" && !!statuses.length && statuses.every(s => informationalOutcomes.includes(s || ""));
    const status = informational ? "NOT APPLICABLE" : flagged ? "FLAGGED" : passed ? "PASSED" : statuses.includes("INSUFFICIENT_EVIDENCE" as never) ? "INSUFFICIENT EVIDENCE" : statuses.includes("SECOND_CHECK_PENDING" as never) ? "SECOND CHECK NEEDED" : "CHECK INCOMPLETE", Icon = informational ? Minus : flagged ? X : passed ? Check : CircleAlert;
    return <div key={label} className="rm-check-row" style={{ animationDelay: `${i * 60}ms` }}><div><h3>{label}</h3><p>{description}</p></div><span className="rm-tag" data-status={flagged ? "flagged" : passed ? "passed" : "incomplete"}><Icon size={13} aria-hidden />{status}</span></div>;
  })}<p className="rm-ledger-foot">A passed check covers only the evidence available. Incomplete checks stay open for review.</p></section>;
}
