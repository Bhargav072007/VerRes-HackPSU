"use client";

import { useEffect, useRef, type RefObject } from "react";

export function EvidenceThread({ grid, citationId }: { grid: RefObject<HTMLDivElement | null>; citationId: string }) {
  const path = useRef<SVGPathElement>(null);
  useEffect(() => {
    const host = grid.current, stroke = path.current;
    if (!host || !stroke) return;
    const marker = host.querySelector(`#citation-${CSS.escape(citationId)}`);
    const target = host.querySelector(".rm-evidence-panel > header");
    if (!marker || !target) return;
    let frame = 0;
    function draw() {
      if (!host || !stroke || !marker || !target) return;
      const r = host.getBoundingClientRect();
      const a = marker.getBoundingClientRect();
      const b = target.getBoundingClientRect();
      const x = a.right - r.left + 4, y = a.top - r.top + a.height / 2;
      const endX = b.left - r.left - 3, endY = b.top - r.top + b.height / 2;
      if (a.bottom < 175 || a.top > innerHeight || endX - x < 15) {
        stroke.removeAttribute("d"); return;
      }
      const bend = endX - 11;
      stroke.setAttribute("d", `M${x},${y} C${(x + bend)/2},${y + 5} ${bend},${y - 5} ${bend},${y} L${bend},${endY} Q${bend},${endY - 2} ${endX},${endY}`);
    }
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(draw); };
    const observer = new ResizeObserver(schedule);
    observer.observe(host); observer.observe(marker); observer.observe(target);
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    schedule();
    return () => {
      cancelAnimationFrame(frame); observer.disconnect();
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule);
    };
  }, [grid, citationId]);
  return <svg className="rm-evidence-thread" aria-hidden="true"><path ref={path} pathLength="1" /></svg>;
}
