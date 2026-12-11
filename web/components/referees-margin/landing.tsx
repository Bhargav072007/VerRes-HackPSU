"use client";

import { useEffect, useRef } from "react";
import { MarginHeader } from "./chrome";
import { landingMarkup } from "./landing-markup";

const markup = { __html: landingMarkup };

export function MarginLanding() {
  const surface = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = surface.current;
    const extension = document.createElement("script");
    extension.type = "module";
    extension.textContent = `import {mountLanding} from "/referees-margin/landing.js"; document.dispatchEvent(new CustomEvent("verres:mount-margin",{detail:mountLanding}));`;
    const mounted = (event: Event) => {
      if (host && event instanceof CustomEvent) cleanup = event.detail(host);
    };
    let cleanup: (() => void) | undefined;
    document.addEventListener("verres:mount-margin", mounted, { once: true });
    document.head.append(extension);
    return () => {
      cleanup?.();
      extension.remove();
      document.removeEventListener("verres:mount-margin", mounted);
    };
  }, []);

  return <div className="rm-surface rm-landing" ref={surface}><MarginHeader landing /><div dangerouslySetInnerHTML={markup} /></div>;
}
