// Approved Referee’s Margin design, with audited source labels and actual app routes.
export const landingMarkup = String.raw`
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <defs>
    <linearGradient id="verres-ribbon" x1="0" y1="0" x2="1" y2=".55"><stop offset="0" stop-color="#850909"/><stop offset=".45" stop-color="#EB4603"/><stop offset=".72" stop-color="#F8820C"/><stop offset="1" stop-color="#FEE6AA"/></linearGradient>
    <symbol id="vr-mark" viewBox="0 0 1141 623"><path fill="url(#verres-ribbon)" fill-rule="evenodd" d="M 18.224 26.750 C 25.989 39.263, 33.774 51.975, 35.525 55 C 37.275 58.025, 45.220 71.300, 53.179 84.500 C 61.139 97.700, 70.932 114.125, 74.942 121 C 83.781 136.155, 98.646 161.587, 105.044 172.500 C 107.623 176.900, 114.574 189.050, 120.490 199.500 C 126.406 209.950, 135.086 225.250, 139.778 233.500 C 156.298 262.546, 173.566 293.242, 179.719 304.500 C 182.424 309.450, 193.665 329.700, 204.697 349.500 C 215.730 369.300, 226.215 388.200, 227.996 391.500 C 229.777 394.800, 234.053 402.675, 237.497 409 C 245.805 424.259, 269.185 468.188, 275.018 479.500 C 287.889 504.460, 312.035 549.833, 317.858 560 C 337.991 595.154, 358.755 612.651, 387.360 618.566 C 398.558 620.882, 702.106 620.146, 712.500 617.778 C 738.364 611.885, 758.302 599.584, 774.167 579.728 C 778.200 574.681, 787.271 562.440, 794.325 552.526 C 801.378 542.612, 809.579 531.125, 812.549 527 C 821.479 514.597, 845.515 480.699, 859.350 461 C 866.495 450.825, 878.273 434.175, 885.524 424 C 921.021 374.182, 959.968 319.408, 979.382 292 C 988.538 279.075, 999.285 263.924, 1003.264 258.331 C 1007.244 252.738, 1013.751 243.513, 1017.724 237.831 C 1021.697 232.149, 1033.135 215.800, 1043.142 201.500 C 1053.149 187.200, 1064.604 170.775, 1068.599 165 C 1072.594 159.225, 1078.865 150.225, 1082.535 145 C 1106.971 110.208, 1138 64.438, 1138 63.184 C 1138 61.107, 922.606 60.027, 899 61.986 C 859.807 65.238, 832.147 77.712, 805.966 103.942 C 794.364 115.565, 792.046 118.584, 774.819 144.500 C 757.928 169.910, 685.460 280.170, 666.372 309.500 C 662.077 316.100, 651.574 332.077, 643.032 345.005 C 634.489 357.934, 621.702 377.372, 614.616 388.203 L 601.732 407.894 593.616 412.830 C 582.775 419.423, 579.063 421.238, 577.581 420.669 C 576.389 420.212, 572.092 413.501, 553.914 383.711 C 545.410 369.775, 527.318 340.377, 514.543 319.739 C 510.716 313.558, 503.477 301.750, 498.456 293.500 C 488.649 277.389, 488.874 277.754, 451.330 217 C 423.024 171.194, 406.023 143.756, 387.512 114 C 380.497 102.725, 371.151 87.650, 366.743 80.500 C 362.334 73.350, 354.892 61.650, 350.204 54.500 C 330.630 24.648, 308.105 9.320, 277.566 5.072 C 272.395 4.353, 226.086 4, 136.981 4 L 4.106 4 18.224 26.750"/></symbol>
    <radialGradient id="atomg" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#FBF7EE"/><stop offset=".6" stop-color="#9AA0B8"/><stop offset="1" stop-color="#4B4F63"/></radialGradient>
    <radialGradient id="atomc" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#E3E8FF"/><stop offset=".55" stop-color="#2B41C4"/><stop offset="1" stop-color="#1E2E91"/></radialGradient>
  </defs>
</svg>
<div class="wipe" id="wipe" aria-hidden="true"></div>



<!-- =============== LANDING =============== -->
<main id="main" tabIndex="-1">
<div data-screen="landing" style="position:relative">
  <svg class="mthread" id="mthread" aria-hidden="true"><path id="mtp"/><g id="mtk"></g></svg>
  <section class="hero in rm-opening" aria-labelledby="opening-title">
    <div class="wrap">
      <div class="hero-copy">
        <div class="kicker">Pre-submission research integrity</div>
        <h1 class="mega" id="opening-title">Say <span class="circled">only<svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><path d="M30 18 C70 4 160 6 186 30 C204 50 180 82 120 90 C60 98 10 84 8 56 C6 34 40 16 96 12"/></svg></span><br>what your<br><span class="src mk wave src-wave" style="--dl:1.25s;--d:.8s">sources<svg class="pen" viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M4 12 C30 4 50 18 76 10 S124 4 150 12 S186 16 196 7"/></svg></span><br>say.</h1>
        <p class="lede">VerRes follows every citation in your manuscript to the passage behind it, and marks where a sentence claims more than its source reports — before a referee does.</p>
        <div class="cta-row">
          <a class="btn btn-ink" href="/intake">Review a paper</a>
          <a class="btn btn-line" href="/report/sample-paper3?flag=c00003">Open the sample report</a>
        </div>
        <p class="fine">Every finding links to its evidence. When a source can’t be read, the report says so.</p>
        <div class="key" aria-label="How to read the marks">
          <div><i class="k-ink"></i><b>Ink</b>What you wrote</div>
          <div><i class="k-cob"></i><b>Cobalt</b>What the source reports</div>
          <div><i class="k-or"></i><b>Orange</b>The referee’s mark</div>
        </div>
      </div>
    </div>
  </section>

  <section class="rm-second-screen" aria-label="Citation walkthrough">
    <div class="wrap">
      <div class="walk" id="walkthrough" data-step="0" aria-roledescription="walkthrough">
        <div class="walk-head">
          <span class="label">Case 05 · “Human-level”?</span>
          <span class="mono">From a recorded VerRes run on the sample draft</span>
        </div>
        <div class="page" id="page">
          <!-- Panel A -->
          <article class="panel pA" data-panel="0" aria-labelledby="capA">
            <div class="cap" id="capA"><em>1</em> — The draft says</div>
            <div class="content">
              <div class="draft-meta">Your draft · Introduction · sentence 05</div>
              <p class="draft">BERT demonstrated that pre-trained Transformers achieve <span class="hl">human-level language understanding</span><span class="mk" style="vertical-align:3px"><span class="cite" id="cite2" style="vertical-align:0">[2]</span><svg class="pen cite-ring" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M40 14 C90 2 170 8 188 36 C200 62 160 92 100 94 C40 96 6 78 8 50 C10 28 40 12 80 10"/></svg></span>.</p>
              <div class="note" aria-label="Referee note">That’s a big claim. What does [2] actually report?
              </div>
            </div>
            <span class="ghost" aria-hidden="true">1</span>
          </article>
          <!-- Panel B -->
          <article class="panel pB" data-panel="1" aria-labelledby="capB">
            <div class="cap" id="capB"><em>2</em> — [2] resolves to</div>
            <div class="content">
              <div class="from">from [2] in your sentence</div>
              <div class="ref-row" id="refB"><span class="ref-num">2</span><div><div class="ref-title">BERT: Pre-training of deep bidirectional transformers for language understanding</div><div class="ref-by">Devlin, Chang, Lee &amp; Toutanova · 2019</div></div></div>
              <div class="ticks">
                <span class="tick"><i></i>arXiv:1810.04805</span>
                <span class="tick"><i></i>Retraction status unknown</span>
                <span class="tick gray mk"><i></i>Read: abstract only<svg class="pen abs-under" viewBox="0 0 200 10" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 6 C50 2 120 9 198 4"/></svg></span>
              </div>
              <p class="abs"><span class="lbl">Abstract, recorded passage (excerpt)</span>“…obtains <span class="chl" id="absB">new state-of-the-art results on eleven natural language processing tasks</span>…”</p>
                          </div>
            <span class="ghost" aria-hidden="true">2</span>
          </article>
          <!-- Panel C -->
          <article class="panel pC" data-panel="2" aria-labelledby="capC">
            <div class="cap" id="capC"><em>3</em> — What was measured</div>
            <div class="content">
              <div class="from">from “eleven … tasks” in the abstract</div>
              <div class="fig-h">
                <div class="fig-title" id="figC">Table 1 · GLUE test scores</div>
                <span class="ctx-tag">Context · not read by verifier</span>
              </div>
              <div class="fig-sub">BERT-Large · 8 GLUE tasks · what each task asks · Devlin et al. 2019</div>
<div class="hbars" id="bars" role="img" aria-label="BERT-Large GLUE test scores by task: MNLI 86.7, QQP 72.1, QNLI 92.7, SST-2 94.9, CoLA 60.5, STS-B 86.5, MRPC 89.3, RTE 70.1. Dashed ticks mark OpenAI GPT.">
                <div class="hb" style="--v:86.7;--g:82.1;--i:0"><b>MNLI</b><span class="q">Does B follow from A?</span><span class="track"><span class="fill"></span><span class="gpt"></span></span><span class="val">86.7</span></div>
                <div class="hb" style="--v:72.1;--g:70.3;--i:1"><b>QQP</b><span class="q">Same question?</span><span class="track"><span class="fill"></span><span class="gpt"></span></span><span class="val">72.1</span></div>
                <div class="hb" style="--v:92.7;--g:87.4;--i:2"><b>QNLI</b><span class="q">Does it answer the question?</span><span class="track"><span class="fill"></span><span class="gpt"></span></span><span class="val">92.7</span></div>
                <div class="hb" style="--v:94.9;--g:91.3;--i:3"><b>SST-2</b><span class="q">Positive or negative review?</span><span class="track"><span class="fill"></span><span class="gpt"></span></span><span class="val">94.9</span></div>
                <div class="hb" style="--v:60.5;--g:45.4;--i:4"><b>CoLA</b><span class="q">Grammatical sentence?</span><span class="track"><span class="fill"></span><span class="gpt"></span></span><span class="val">60.5</span></div>
                <div class="hb" style="--v:86.5;--g:80.0;--i:5"><b>STS-B</b><span class="q">How similar, 1–5?</span><span class="track"><span class="fill"></span><span class="gpt"></span></span><span class="val">86.5</span></div>
                <div class="hb" style="--v:89.3;--g:82.3;--i:6"><b>MRPC</b><span class="q">Paraphrase?</span><span class="track"><span class="fill"></span><span class="gpt"></span></span><span class="val">89.3</span></div>
                <div class="hb" style="--v:70.1;--g:56.0;--i:7"><b>RTE</b><span class="q">Entailment, small data</span><span class="track"><span class="fill"></span><span class="gpt"></span></span><span class="val">70.1</span></div>
              </div>
              <svg class="brace" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path d="M0.5 1 Q0.5 6 6 6 L44 6 Q50 6 50 11 Q50 6 56 6 L94 6 Q99.5 6 99.5 1" vector-effect="non-scaling-stroke"/></svg>
              <div class="c-row">
                <div class="fig-legend"><span><i></i>BERT-Large</span><span><i class="d"></i>OpenAI GPT</span></div>
                <div class="c-note" id="cnote">Eight test sets. Model comparisons, no human baseline.</div>
              </div>
            </div>
            <span class="ghost" aria-hidden="true">3</span>
          </article>
          <!-- Panel D -->
          <article class="panel pD" data-panel="3" aria-labelledby="capD">
            <div class="cap" id="capD"><em>4</em> — The referee narrows it</div>
            <div class="stamp" id="stampD">Partially supported<small>recorded verdict · finding 05</small></div>
            <div class="content">
              <div class="from">from the recorded abstract · table for context</div>
              <div class="verdict">
                <div class="scope" aria-hidden="true">
                  <svg viewBox="0 0 132 118">
                    <circle class="big" cx="66" cy="59" r="56"/>
                    <text x="66" y="24" text-anchor="middle" class="lab-or">claimed:</text>
                    <text x="66" y="37" text-anchor="middle" class="lab-or">human-level</text>
                    <g id="dots"></g>
                    <text x="66" y="86" text-anchor="middle">11 tasks</text>
                    <text x="66" y="97" text-anchor="middle">(reported)</text>
                  </svg>
                </div>
                <div class="talk">
                  <div class="say"><span class="who a">Author</span><p>“…achieve human-level language understanding.”</p></div>
                  <div class="say"><span class="who s">Source</span><p>State-of-the-art results on eleven NLP tasks.</p></div>
                  <div class="say"><span class="who r">Referee</span><p class="rnote">Benchmark wins ≠ general understanding.</p></div>
                </div>
                <div><span class="rev-l">Narrower claim</span><div class="rev">BERT demonstrated that pre-trained Transformers <span class="strike">achieve human-level language understanding</span> <span class="caret">∧</span><span class="ins">set new state-of-the-art results on eleven NLP benchmark tasks</span> [2].</div></div>
              </div>
              <div class="d-foot">
                <span class="mono">Recorded finding: abstract only. Table: walkthrough context.</span>
                <a class="btn btn-ink btn-sm open-btn" href="/report/sample-paper3?flag=c00003" id="openFinding">Open finding 05 in the report →</a>
              </div>
            </div>
            <span class="ghost" aria-hidden="true">4</span>
          </article>
          <svg class="thread" id="thread" aria-hidden="true">
            <path class="t" id="t1"/><path class="t" id="t2"/><path class="t" id="t3"/>
            <path class="head" id="h1"/><path class="head" id="h2"/><path class="head" id="h3"/>
            <circle class="knot" id="k0" r="4.5"/>
          </svg>
        </div>
        <div class="controls" role="group" aria-label="Walkthrough controls">
          <button class="icon" id="prev" aria-label="Previous step"><svg viewBox="0 0 16 16"><path d="M10 2 L4 8 L10 14" fill="none" stroke="currentColor" stroke-width="2.5"/></svg></button>
          <div class="steps" id="steps">
            <button data-go="0"><span class="n">01</span>The draft<span class="prog"></span></button>
            <button data-go="1"><span class="n">02</span>Trace [2]<span class="prog"></span></button>
            <button data-go="2"><span class="n">03</span>What was measured<span class="prog"></span></button>
            <button data-go="3"><span class="n">04</span>Narrower claim<span class="prog"></span></button>
          </div>
          <div class="mid" hidden id="mid"><span class="label" id="midLabel">1 / 4 · The draft</span><span class="minimap" aria-hidden="true"><i class="a"></i><i></i><i></i><i class="d"></i></span></div>
          <button class="icon" id="play" aria-label="Play walkthrough"><svg viewBox="0 0 16 16" id="playIcon"><path d="M4 2 L14 8 L4 14 Z" fill="currentColor"/></svg></button>
          <button class="icon" id="next" aria-label="Next step"><svg viewBox="0 0 16 16"><path d="M6 2 L12 8 L6 14" fill="none" stroke="currentColor" stroke-width="2.5"/></svg></button>
        </div>
        <div class="motion-note"><span>Scroll to read<span class="kb"> · ← → to step</span></span><span>Motion: <button id="motionToggle" aria-pressed="false">on</button></span></div>
      </div>
    </div>
  </section>

  <section class="band watch" id="method">
    <div class="wrap">
      <div class="sec-h">
        <div><div class="kicker">Method</div><h2>Six checks,<br><span class="mk loop" style="--dl:.45s">one page.<svg class="pen" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M30 18 C70 4 160 6 186 30 C204 50 180 82 120 90 C60 98 10 84 8 56 C6 34 40 16 96 12"/></svg></span></h2></div>
        <p>Each citation runs through the same sequence. The strip below is the order VerRes works in; the report keeps every step’s evidence attached to the sentence it came from.</p>
      </div>
      <div class="strip">
        <div class="sp rvl" style="--i:0"><span class="no">01</span><h3>Parse</h3><svg viewBox="0 0 120 64" aria-hidden="true"><g fill="none" stroke="#15120E" stroke-width="2"><path d="M8 12 H92"/><path d="M8 24 H70"/><path d="M8 36 H100"/><path d="M8 48 H58"/></g><rect x="74" y="18" width="18" height="12" fill="none" stroke="#EB4603" stroke-width="2"/><rect x="62" y="42" width="18" height="12" fill="none" stroke="#EB4603" stroke-width="2"/></svg><p>Split the manuscript into sentences and citations; scan for hidden text.</p></div>
        <div class="sp rvl" style="--i:1"><span class="no">02</span><h3>Resolve</h3><svg viewBox="0 0 120 64" aria-hidden="true"><g fill="none" stroke="#15120E" stroke-width="2"><rect x="6" y="20" width="22" height="22"/><circle cx="96" cy="14" r="8"/><circle cx="96" cy="34" r="8"/><circle cx="96" cy="54" r="8" stroke-dasharray="3 3"/></g><path d="M28 31 C55 31 60 14 88 14 M28 31 C60 31 70 34 88 34" fill="none" stroke="#2B41C4" stroke-width="2"/></svg><p>Find each reference in Crossref, OpenAlex and arXiv.</p></div>
        <div class="sp rvl" style="--i:2"><span class="no">03</span><h3>Retraction</h3><svg viewBox="0 0 120 64" aria-hidden="true"><rect x="22" y="8" width="54" height="48" fill="none" stroke="#15120E" stroke-width="2"/><g stroke="#15120E" stroke-width="2"><path d="M30 20 H66 M30 30 H60 M30 40 H66"/></g><rect x="56" y="26" width="58" height="20" fill="#FBF7EE" stroke="#850909" stroke-width="2.5" transform="rotate(-8 85 36)"/><text x="85" y="40" text-anchor="middle" font-family="Big Shoulders Display" font-weight="900" font-size="12" fill="#850909" transform="rotate(-8 85 36)" letter-spacing="1">RETRACTED</text></svg><p>Trace any retraction finding to its notice.</p></div>
        <div class="sp rvl" style="--i:3"><span class="no">04</span><h3>Sources</h3><svg viewBox="0 0 120 64" aria-hidden="true"><rect x="10" y="6" width="44" height="54" fill="none" stroke="#15120E" stroke-width="2"/><g stroke="#15120E" stroke-width="2"><path d="M17 16 H47 M17 24 H44"/></g><rect x="15" y="30" width="34" height="8" fill="#D5DBFB"/><rect x="66" y="6" width="44" height="54" fill="none" stroke="#6B665E" stroke-width="2" stroke-dasharray="4 4"/><text x="88" y="37" text-anchor="middle" font-family="IBM Plex Mono" font-size="9" fill="#4B443A">no text</text></svg><p>Load the cited passage — full text or abstract — and say which.</p></div>
        <div class="sp rvl" style="--i:4"><span class="no">05</span><h3>Verify</h3><svg viewBox="0 0 120 64" aria-hidden="true"><rect x="4" y="16" width="44" height="10" fill="#FFCDA8"/><path d="M4 30 H48" stroke="#15120E" stroke-width="2"/><rect x="72" y="16" width="44" height="10" fill="#D5DBFB"/><path d="M72 30 H116" stroke="#15120E" stroke-width="2"/><path d="M48 21 C58 8 62 8 72 21" fill="none" stroke="#EB4603" stroke-width="2.5"/><path d="M26 44 C40 58 80 58 94 44" fill="none" stroke="#EB4603" stroke-width="2.5"/></svg><p>Compare the claim with a quote verified in the source.</p><svg class="pen verify-ring" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true" style="--dl:1.3s;--d:1.1s"><path pathLength="1" d="M60 4 C130 0 196 6 197 46 C198 86 150 98 96 97 C40 96 3 88 3 50 C3 14 40 3 110 6"/></svg><span class="hand-note">the step that matters</span></div>
        <div class="sp rvl" style="--i:5"><span class="no">06</span><h3>Review</h3><svg viewBox="0 0 120 64" aria-hidden="true"><g fill="none" stroke="#15120E" stroke-width="2"><path d="M8 18 h26 a4 4 0 0 1 4 4 v12 a4 4 0 0 1-4 4 h-16 l-6 6 v-6 h-4 a4 4 0 0 1-4-4 v-12 a4 4 0 0 1 4-4z"/><path d="M46 10 h26 a4 4 0 0 1 4 4 v12 a4 4 0 0 1-4 4 h-16 l-6 6 v-6 h-4 a4 4 0 0 1-4-4 v-12 a4 4 0 0 1 4-4z"/><path d="M84 18 h26 a4 4 0 0 1 4 4 v12 a4 4 0 0 1-4 4 h-16 l-6 6 v-6 h-4 a4 4 0 0 1-4-4 v-12 a4 4 0 0 1 4-4z"/></g><path d="M30 56 H90" stroke="#EB4603" stroke-width="3"/></svg><p>Three AI reviewers and an area chair set priorities.</p></div>
      </div>
      <svg class="strip-line" viewBox="0 0 1000 34" preserveAspectRatio="none" aria-hidden="true"><g class="pen" style="--d:1.6s;--dl:.9s;--sw:3px"><path pathLength="1" d="M8 16 C120 8 200 24 330 16 S560 8 670 17 S880 24 978 15"/><path pathLength="1" d="M962 6 L980 15 L962 25" style="--dl:2.4s;--d:.3s"/></g></svg>
      <div class="stats">
        <div class="stat rvl" style="--i:0;--rd:700ms"><b data-count="6">6</b><span>checks per citation</span></div>
        <div class="stat rvl" style="--i:1;--rd:700ms"><b data-count="5">5</b><span>scholarly sources searched</span></div>
        <div class="stat rvl" style="--i:2;--rd:700ms"><b data-count="24" data-suffix=" s">24 s</b><span>median review time, recorded runs</span></div>
      </div>
    </div>
  </section>

  <section class="band watch" id="examples">
    <div class="wrap">
      <div class="sec-h">
        <div><div class="kicker">Guided examples</div><h2>Same question,<br><span class="mk wave" style="--dl:.45s;--d:.8s">other fields.<svg class="pen" viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M4 12 C30 4 50 18 76 10 S124 4 150 12 S186 16 196 7"/></svg></span></h2></div>
        <p>A claim is only as wide as its evidence. These two figures are worked by hand to show the reasoning — they are illustrations, not VerRes runs.</p>
      </div>
      <div class="ex">
        <article class="exc watch rvl" id="exLattice">
          <span class="gtag">Guided example</span>
          <div class="claim"><span class="lbl">The draft says</span><p>“Each conventional cell of tungsten’s body-centred cubic lattice holds <span class="hl">nine atoms</span>: one at every corner and one at the centre.”</p></div>
          <div class="figwrap">
            <div class="fig">
              <svg class="lat" viewBox="0 0 270 270" role="img" aria-label="Body-centred cubic conventional cell: eight corner atoms, each shared by eight cells, and one atom at the body centre.">
                <g id="latG"></g>
              </svg>
            </div>
            <div class="read">
              <div style="--i:0"><div class="who" style="color:var(--cobalt)">What the figure shows</div><p>Nine atom positions touch the cell. But each corner atom sits where eight cells meet, so only an eighth of it belongs to this one.</p></div>
              <div class="eq" style="--i:1" aria-live="polite"><span class="ln">corners&nbsp; 8 × 1/8 = <b>1</b></span><span class="ln">centre&nbsp;&nbsp; 1 × 1 = <b>1</b></span><span class="ln">per cell&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; = <b>2 atoms</b></span></div>
              <div style="--i:1"><div class="who" style="color:var(--orange-deep)">Referee</div><p class="rnote">Count shares, not positions: two atoms per conventional cell.</p></div>
            </div>
          </div>
          <div class="credit"><span>Diagram drawn for VerRes. Tungsten (W), body-centred cubic, a ≈ 3.165 Å at room temperature.</span><button class="toggle" id="countBtn" aria-pressed="false">Count shared atoms</button></div>
        </article>
        <article class="exc watch rvl" id="exMicro" style="--i:2">
          <span class="gtag">Guided example</span>
          <div class="claim"><span class="lbl">The draft says</span><p>“The micrograph shows chromosomes <span class="hl">moving to opposite spindle poles</span>.”</p></div>
          <div class="figwrap">
            <div class="fig dark">
              <div class="micro" id="micro">
                <img src="/referees-margin/metaphase-hela-andrews-wellcome-B0005547.jpg" alt="Fluorescence micrograph of a human HeLa cell in metaphase: chromosomes (white) lined up across the middle, centromeres (yellow), spindle microtubules (turquoise) fanning out to two poles." width="618" height="717">
                <svg viewBox="0 0 618 717" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
                  <defs><clipPath id="plateClip"><rect class="plate-clip" x="0" y="0" width="618" height="0"/></clipPath></defs><path class="plate" clip-path="url(#plateClip)" d="M262 40 C280 200 300 480 352 690"/>
                  <text class="t" x="300" y="34">metaphase plate</text>
                  <circle class="pole" pathLength="1" cx="104" cy="380" r="30"/><text class="t" x="70" y="450">pole</text>
                  <circle class="pole" pathLength="1" cx="520" cy="350" r="30"/><text class="t" x="486" y="420">pole</text>
                  <text class="t2" x="618" y="700" text-anchor="end">one frame, one moment</text>
                </svg>
              </div>
            </div>
            <div class="read">
              <div style="--i:0"><div class="who" style="color:var(--cobalt)">What the figure shows</div><p>Chromosomes aligned at the metaphase plate, between two spindle poles. That is a position at one instant.</p></div>
              <div style="--i:1"><div class="who" style="color:var(--ink-2)">What it can’t show</div><p>Direction or movement. That needs a time series through anaphase — or a source that reports one.</p></div>
              <div style="--i:2"><div class="who" style="color:var(--orange-deep)">Referee</div><p class="rnote">Say “aligned between the poles,” not “moving to” them.</p></div>
            </div>
          </div>
          <div class="credit"><span>“Human HeLa cancer cells, metaphase.” Paul Andrews / Univ. Dundee. <a href="https://wellcomecollection.org/works/ytwzt5p8">Wellcome Collection</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Cropped; annotations added.</span><button class="toggle" id="annoBtn" aria-pressed="true">Annotations</button></div>
        </article>
      </div>
    </div>
  </section>

  <section class="band watch" id="limits">
    <div class="wrap">
      <div class="sec-h">
        <div><div class="kicker">Limits</div><h2>What we<br><span class="mk boxed" style="--dl:.45s;--d:1.1s">won’t guess.<svg class="pen" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M12 6 C70 3 140 5 194 9 C197 40 196 70 192 93 C130 97 70 95 7 91 C4 60 5 30 14 2"/></svg></span></h2></div>
        <p>An empty panel is an honest panel. When VerRes can’t see the evidence, the finding stays open and says why.</p>
      </div>
      <div class="limits">
        <div class="lim rvl" style="--i:0"><div class="blank"><span>Text not available</span><svg class="pen" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true" style="--dl:calc(var(--i,0) * 140ms + .6s)"><path pathLength="1" d="M70 6 C140 3 195 16 196 48 C197 84 140 96 92 95 C40 94 4 80 6 48 C8 22 40 9 84 8"/></svg></div><div class="txt"><h3>No source text</h3><p>Paywalled or unreadable. We don’t infer what it says.</p><span class="res">→ Needs review · reason shown</span></div></div>
        <div class="lim rvl" style="--i:1"><div class="blank"><span>Abstract is silent</span><svg class="pen" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true" style="--dl:calc(var(--i,0) * 140ms + .6s)"><path pathLength="1" d="M70 6 C140 3 195 16 196 48 C197 84 140 96 92 95 C40 94 4 80 6 48 C8 22 40 9 84 8"/></svg></div><div class="txt"><h3>Abstract doesn’t address it</h3><p>Abstract-only evidence can’t settle a strong claim either way.</p><span class="res">→ Insufficient evidence</span></div></div>
        <div class="lim rvl" style="--i:2"><div class="blank"><span>Quote unverified</span><svg class="pen" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true" style="--dl:calc(var(--i,0) * 140ms + .6s)"><path pathLength="1" d="M70 6 C140 3 195 16 196 48 C197 84 140 96 92 95 C40 94 4 80 6 48 C8 22 40 9 84 8"/></svg></div><div class="txt"><h3>Quote can’t be matched</h3><p>If the passage isn’t found verbatim in the source, it isn’t shown as evidence.</p><span class="res">→ Needs review · reason shown</span></div></div>
        <div class="lim rvl" style="--i:3"><div class="blank"><span>Identity unverified</span><svg class="pen" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true" style="--dl:calc(var(--i,0) * 140ms + .6s)"><path pathLength="1" d="M70 6 C140 3 195 16 196 48 C197 84 140 96 92 95 C40 94 4 80 6 48 C8 22 40 9 84 8"/></svg></div><div class="txt"><h3>Reference is ambiguous</h3><p>Not found, or the DOI points somewhere else. No claim is compared.</p><span class="res">→ Not found / DOI mismatch</span></div></div>
      </div>
    </div>
  </section>

  <section class="band watch" id="closing"><span id="submit" aria-hidden="true"></span>
    <div class="wrap closing">
      <h2>Give your draft<br>a <em class="mk loop wide" style="--dl:.45s;--d:1s">second reader.<svg class="pen" viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M30 18 C70 4 160 6 186 30 C204 50 180 82 120 90 C60 98 10 84 8 56 C6 34 40 16 96 12"/></svg></em></h2>
      <div>
        <p>Upload a PDF or paste an arXiv ID or DOI. Recorded samples let you try the workflow without submitting a manuscript.</p>
        <div class="cta-row"><a class="btn btn-ink nudge" href="/intake">Review a paper</a><a class="btn btn-line" href="/check/sample-paper3">Watch a recorded run</a></div>
      </div>
      <svg class="pen close-arrow" id="closeArrow" aria-hidden="true" style="--dl:1.3s;--d:.9s"><path pathLength="1" id="closeArrowP"/><path pathLength="1" id="closeArrowH" style="--dl:2.1s;--d:.25s"/></svg>
    </div>
  </section>
  <footer>
    <div class="wrap">
      <div><a class="brand" href="/"><svg aria-hidden="true"><use href="#vr-mark"/></svg><b>VerRes</b></a><p style="margin-top:10px">Built for the Penn State Nittany AI Challenge. Data from Crossref, OpenAlex, arXiv, PubMed, Retraction Watch; parsing by GROBID.</p></div>
      <div><h4>Figures &amp; credits</h4>
        <p>Walkthrough: sentence 05 and its verdict come from a recorded VerRes run on the sample test draft. GLUE scores re-set from <a href="https://aclanthology.org/N19-1423.pdf#page=6">Devlin et al. (2019), <i>BERT</i>, NAACL-HLT, Table 1</a> (test set; F1 for QQP/MRPC, Spearman for STS-B, accuracy otherwise; MNLI matched). Abstract excerpt from arXiv:1810.04805.</p>
        <p>Micrograph: “Human HeLa cancer cells, metaphase,” Paul Andrews / University of Dundee, <a href="https://wellcomecollection.org/works/ytwzt5p8">Wellcome Collection</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Lattice diagram drawn for VerRes.</p>
      </div>
    </div>
  </footer>
</div>

</main>`;
