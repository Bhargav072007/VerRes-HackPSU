"use client";

import { DotLogoCanvas } from "@/components/dot-matrix";
import { usePolishMotion } from "@/components/landing-chrome";
import { useEffect, useState, type MouseEvent } from "react";
import { ThemeToggle } from "@/components/theme-toggle";

const landingLinks = [["Walkthrough", "walkthrough"], ["Method", "method"], ["Examples", "examples"], ["Limits", "limits"]] as const;

export function MarginHeader({ homeLink = "/", landing = false }: { homeLink?: string; landing?: boolean }) {
  const [menu, setMenu] = useState(false);
  const reduced = usePolishMotion();
  useEffect(() => {
    if (!menu) return;
    const esc = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenu(false);
      document.getElementById("rmMenuToggle")?.focus();
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [menu]);
  function jump(event: MouseEvent<HTMLAnchorElement>, slug: string) {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const section = document.getElementById(slug);
    if (!section) return;
    event.preventDefault();
    setMenu(false);
    const still = reduced || !!section.closest(".rm-surface.rm");
    const top = section.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top, behavior: still ? "instant" : "smooth" });
  }
  return <header className={landing ? "top" : "top rm-app-top"}><div className="wrap">
    <div className="rm-brand-lockup">
      <button type="button" className="rm-dot-logo" aria-label="Animate VerRes logo" disabled={reduced}>
        <DotLogoCanvas variant="masthead" />
        <span className="rm-dot-fallback" aria-hidden />
      </button>
      <a className="brand" href={homeLink} aria-label="VerRes home"><b>VerRes</b></a>
    </div>
    {landing ? <>
      <nav className={`nav${menu ? " rm-menu-open" : ""}`} id="rmPrimary" aria-label="Primary">
        {landingLinks.map(([label, slug]) => <a key={slug} href={`#${slug}`} data-jump={slug} onClick={event => jump(event, slug)}>{label}</a>)}
        <a className="btn btn-ink btn-sm" href="/intake">Review a paper</a>
      </nav>
      <button className="menu-btn" id="rmMenuToggle" aria-label="Toggle navigation" aria-controls="rmPrimary" aria-expanded={menu} onClick={() => setMenu(!menu)}>Menu</button>
    </> : <a className="rm-back" href={homeLink}>← Back to VerRes</a>}
    <ThemeToggle variant="margin" />
  </div></header>;
}
