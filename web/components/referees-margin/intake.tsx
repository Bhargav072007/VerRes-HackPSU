"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createJob, validatePdf, type JobInput } from "@/lib/api";
import { recordedReviews } from "@/lib/recorded-review";
import { MarginHeader } from "./chrome";

export function MarginIntake() {
  const router = useRouter();
  const fileInput = useRef<HTMLInputElement>(null);
  const pending = useRef(false);
  const [identifier, setIdentifier] = useState("");
  const [busy, setBusy] = useState(false);
  const [drag, setDrag] = useState(false);
  const [error, setError] = useState("");
  const [filename, setFilename] = useState("");

  async function start(input: JobInput) {
    if (pending.current) return;
    pending.current = true;
    setError("");
    setBusy(true);
    setFilename(input.file?.name ?? "");
    const result = await createJob(input);
    if (result.ok) router.push(`/check/${encodeURIComponent(result.job_id)}`);
    else {
      setError(result.error.message);
      setBusy(false);
      pending.current = false;
    }
  }

  function choose(files: FileList | null) {
    if (!files?.length || pending.current) return;
    const error = files.length > 1 ? "Please choose one PDF at a time." : validatePdf(files[0]);
    if (error) setError(error);
    else void start({ file: files[0] });
    if (fileInput.current) fileInput.current.value = "";
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void start({ identifier });
  }

  return <div className="rm-surface">
    <MarginHeader />
    <main id="main" tabIndex={-1}>
      <div className="screen-h"><div className="wrap"><div className="kicker">Step 1 of 3 · Submit</div><h1>Hand over the manuscript.</h1><p>VerRes reads it the way a careful referee would: sentence by sentence, citation by citation.</p></div></div>
      <div className="wrap intake">
        <div className={`drop${drag ? " drag" : ""}`} onDragOver={event => { event.preventDefault(); if (!busy) setDrag(true); }} onDragLeave={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDrag(false); }} onDrop={event => { event.preventDefault(); setDrag(false); choose(event.dataTransfer.files); }}>
          <svg viewBox="0 0 120 120" aria-hidden="true"><rect x="22" y="10" width="62" height="84" fill="#FBF7EE" stroke="#15120E" strokeWidth="3" /><path d="M32 26 H72 M32 36 H66 M32 46 H72 M32 70 H60" stroke="#15120E" strokeWidth="2.5" /><rect x="30" y="52" width="40" height="9" fill="#FFCDA8"/><path d="M91 112 V62 M77 77 L91 62 L105 77" fill="none" stroke="#EB4603" strokeWidth="5" /></svg>
          <h2>Drop your PDF here</h2><p>One PDF · up to 25 MB</p>
          <button disabled={busy} className="btn btn-ink btn-sm" onClick={() => fileInput.current?.click()}>Browse files</button>
          <input ref={fileInput} type="file" accept=".pdf,application/pdf" hidden onChange={event => choose(event.currentTarget.files)} />
          {busy && filename && <p className="hint rm-uploading" role="status">Starting review of {filename}…</p>}
        </div>
        <div className="side">
          <div className="box">
            <label className="label" htmlFor="identifier">Or start from an identifier</label>
            <form className="field" onSubmit={submit}>
              <input id="identifier" aria-label="arXiv ID or DOI" aria-describedby={error ? "source-hint intake-error" : "source-hint"} disabled={busy} value={identifier} onChange={event => { setIdentifier(event.target.value); setError(""); }} placeholder="arXiv ID or DOI, e.g. 1810.04805" />
              <button disabled={busy}>{busy && !filename ? "Starting…" : "Review"}</button>
            </form>
            <div className="hint" id="source-hint">Paste an arXiv ID (1810.04805) or a DOI (10.xxxx/…).</div>
            {error && <p className="rm-error" id="intake-error" role="alert">{error}</p>}
          </div>
          <div className="box"><span className="label">Try a sample</span><div className="samples">
            {Object.entries(recordedReviews).map(([id, [title, note]], index) => <a key={id} className={`sample s${index + 1}`} href={`/check/${id}`}><span className="cov" aria-hidden><i /></span><span><b>{title}</b><span>{note}</span></span><span className="go" aria-hidden>→</span></a>)}
          </div></div>
          <p className="privacy">Only upload manuscripts you’re authorized to submit. Samples do not upload a file or run a new scan.</p>
        </div>
      </div>
    </main>
  </div>;
}
