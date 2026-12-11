"use client";

import { useEffect, useMemo, useReducer, useState } from "react";
import { useJobStream } from "@/hooks/useJobStream";
import { initialJob, jobReducer, type JobState } from "@/lib/job-stream";
import { deriveRoom } from "@/lib/review-room";
import { loadRecordedReview, recordedReviews, type RecordedReviewId } from "@/lib/recorded-review";
import { MarginHeader } from "./chrome";

const phases = [
  ["Parse", ["parser", "hidden"]],
  ["Resolve", ["resolver"]],
  ["Retraction", ["retraction"]],
  ["Sources", ["source"]],
  ["Verify", ["verifier", "claims"]],
  ["Review", ["METHODS", "CLAIMS", "EVIDENCE", "chair"]],
] as const;

function ProgressPanels({ id, state, sample, controls, loadError }: { id: string; state: JobState; sample?: string; controls?: React.ReactNode; loadError?: string }) {
  const room = useMemo(() => deriveRoom(state.log), [state.log]);
  const outcome = state.log.findLast(event => event.type === "done")?.payload;
  const status = outcome && "status" in outcome ? outcome.status : null;
  return <div className="rm-surface">
    <MarginHeader />
    <main id="main" tabIndex={-1}>
      <div className="screen-h"><div className="wrap"><div className="kicker">Step 2 of 3 · Reviewing</div><h1>Reading every citation.</h1><p>{room.title ?? sample ?? "Waiting for the manuscript to be parsed…"}{sample && <> · Sample replay</>}</p></div></div>
      <div className="wrap rv">
        <div className="review-pane">
          <ol className={`rv-page ${state.done ? "complete" : ""}`} aria-label="Review stages">{phases.map(([name, members], i) => {
            const agents = room.agents.filter(agent => members.some(member => agent.id === member));
            const incomplete = agents.some(agent => agent.status === "NEEDS_REVIEW") || (name === "Retraction" && state.done && Object.values(state.rows).some(row => !row.retraction || row.retraction.status === "UNKNOWN"));
            const working = agents.some(agent => agent.status === "WORKING");
            const started = agents.some(agent => agent.status !== "QUEUED");
            const finished = state.done || agents.every(agent => agent.status !== "QUEUED" && agent.status !== "WORKING");
            const latest = room.feed.filter(row => members.some(member => row.agent === member)).slice(-4);
            const stageState = incomplete ? "Needs review" : finished ? "Finished" : working || started ? "Reading" : "Waiting";
            return <li key={name} className={`rp ${finished ? "done" : started ? "run" : ""}`} data-incomplete={incomplete} aria-label={`${name}: ${stageState}`}>
              <div className="cap"><em>{i + 1}</em> — {name}</div><span className="state">{stageState}</span>
              {(started || finished) && <div className="content">
                {i === 0 && state.paper ? <><h3>{state.paper.sentences?.length ?? 0}</h3><p>sentences · {state.paper.references?.length ?? 0} references</p></> : <p>{agents.find(agent => agent.finding)?.finding ?? (finished ? "See the report for details." : "Working through the manuscript…")}</p>}
                {latest.length > 0 && <ul>{latest.map(row => <li key={row.seq}><i className={row.chip && row.chip !== "SUPPORTED" ? "p" : undefined} />{row.text}</li>)}</ul>}
                {working && <div className="busy" aria-hidden />}
              </div>}
            </li>;
          })}
          </ol>
          {state.done && <div role="status" className="rm-result-stamp">{status === "CHECK_INCOMPLETE" ? "Review incomplete" : "Report ready"}<small>{status === "NEEDS_REVIEW" ? "Some findings need review" : "See the supporting evidence"}</small></div>}
          <div className="rv-actions">{controls}{(state.done || sample) && <a className="btn btn-ink btn-sm" href={`/report/${encodeURIComponent(id)}`}>{state.done ? "Open report →" : "Skip to report →"}</a>}</div>
          {loadError && <p role="alert" className="rm-error">{loadError}</p>}
          {Object.entries(state.errors).map(([key, error]) => <p key={key} className="rm-error" role={key === "connection" ? "status" : undefined}>{error}</p>)}
        </div>
        <section className="log review-log" aria-label="Run log"><div className="lh"><span>Run log</span><span>{sample ? "Sample · timing simulated" : "Live evidence"}</span></div>
          <ol role="log" aria-live="polite" aria-relevant="additions">{room.feed.slice(-24).map(row => <li key={row.seq} className={`on ${row.chip && row.chip !== "SUPPORTED" ? "warn" : ""}`}><span className="t">{String(row.seq).padStart(2, "0")}</span>{row.text}</li>)}</ol>
        </section>
      </div>
    </main>
  </div>;
}

export function MarginProgress({ id }: { id: string }) {
  const state = useJobStream(id);
  return <ProgressPanels id={id} state={state} />;
}

export function SampleProgress({ id }: { id: RecordedReviewId }) {
  const [state, dispatch] = useReducer(jobReducer, initialJob);
  const [events, setEvents] = useState<unknown[]>([]);
  const [cursor, setCursor] = useState(0);
  const [paused, setPaused] = useState(false);
  const [loadError, setLoadError] = useState("");
  useEffect(() => {
    const abort = new AbortController();
    void loadRecordedReview(id, abort.signal).then(result => {
      if (abort.signal.aborted) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        dispatch({ type: "snapshot", events: result.events });
        setCursor(result.events.length);
      }
      setEvents(result.events);
    }, () => { if (!abort.signal.aborted) setLoadError("The sample trace could not be loaded. You can still try the report."); });
    return () => abort.abort();
  }, [id]);

  useEffect(() => {
    if (paused || cursor >= events.length) return;
    const end = Math.min(cursor + Math.max(1, Math.ceil(events.length / 23)), events.length);
    const next = window.setTimeout(() => {
      dispatch({ type: "snapshot", events: events.slice(cursor, end) });
      setCursor(end);
    }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 330);
    return () => clearTimeout(next);
  }, [events, cursor, paused]);
  function replay() {
    dispatch({ type: "reset" }); setCursor(0); setPaused(false);
  }
  return <ProgressPanels id={id} state={state} sample={recordedReviews[id][0]} loadError={loadError} controls={<>
    <button type="button" className="btn btn-line btn-sm" disabled={!events.length || cursor >= events.length} onClick={() => setPaused(value => !value)}>{paused ? "Resume" : "Pause"}</button>
    <button type="button" className="btn btn-line btn-sm" disabled={!events.length} onClick={replay}>Replay</button>
  </>} />;
}
