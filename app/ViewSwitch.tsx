"use client";

import { flushSync } from "react-dom";
import type { MouseEvent } from "react";
import s from "./viewswitch.module.css";

export type View = "creative" | "classic";

/* Creative ⇄ Classic switch. Uses the View Transitions API to reveal the new view
   as a circle growing out of the button that was clicked; falls back to an instant swap. */
export default function ViewSwitch({ view, onChange }: { view: View; onChange: (v: View) => void }) {
  const pick = (next: View) => (e: MouseEvent<HTMLButtonElement>) => {
    if (next === view) return;
    const apply = () => { onChange(next); window.scrollTo({ top: 0, behavior: "instant" }); };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void>; skipTransition?: () => void } };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!doc.startViewTransition || reduce) { apply(); return; }

    const b = e.currentTarget.getBoundingClientRect();
    const x = b.left + b.width / 2, y = b.top + b.height / 2;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    // Safety net: if the browser can't render the transition (e.g. background tab), switch anyway.
    let done = false;
    const run = () => { if (done) return; done = true; flushSync(apply); };
    const t = doc.startViewTransition(run);
    window.setTimeout(() => { if (!done) { t.skipTransition?.(); run(); } }, 400);
    t.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 750, easing: "cubic-bezier(.7, 0, .25, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    }).catch(() => {});
  };

  return (
    <div className={s.wrap} data-view={view} role="radiogroup" aria-label="Site style">
      <i className={s.knob} aria-hidden="true" />
      <button type="button" role="radio" aria-checked={view === "creative"} onClick={pick("creative")}>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5l1.6 4.2 4.4.3-3.4 2.8 1.1 4.3L8 10.7l-3.7 2.4 1.1-4.3L2 6l4.4-.3z" /></svg>
        Creative
      </button>
      <button type="button" role="radio" aria-checked={view === "classic"} onClick={pick("classic")}>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2.5h6l3 3v8h-9z M5.5 7.5h5 M5.5 10h5 M9.5 2.5v3h3" /></svg>
        Classic
      </button>
    </div>
  );
}
