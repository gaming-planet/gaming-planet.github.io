"use client";

import { useEffect, useRef, useState } from "react";
import s from "./pet.module.css";

/* Bit — a small jetpack robot that rides a rail on the right edge and follows the scroll.
   All per-frame motion is written straight to the DOM from one rAF loop (no React renders),
   and the loop parks itself whenever Bit is at rest. */

const SECTIONS: [string, string, string][] = [
  ["top", "Home", "Hi, I'm Bit. Scroll, I'll keep up."],
  ["intro", "Intro", "That's Rui-Jia. Nice glasses."],
  ["art", "Art", "All drawn by hand. Drag the rail!"],
  ["games", "Projects", "Flip the Projects / Games switch."],
  ["experience", "Experience", "The serious bit. Well, seriouser."],
  ["education", "Education", "McGill, Software Eng. ’26."],
  ["contact", "Contact", "Say hi — Rui-Jia replies fast."],
];

const TOP_GAP = 88;     // clears the fixed nav
const BOTTOM_GAP = 28;
const SLEEP_AFTER = 10000;

type Mark = { id: string; label: string; y: number };

export default function Pet() {
  const root = useRef<HTMLDivElement>(null);
  const pet = useRef<HTMLButtonElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const eyes = useRef<SVGGElement>(null);
  const flame = useRef<SVGGElement>(null);
  const bubbleTimer = useRef<number | undefined>(undefined);
  const current = useRef("top");

  const [marks, setMarks] = useState<Mark[]>([]);
  const [bubble, setBubble] = useState<{ text: string; key: number } | null>(null);

  const say = (text: string, ms = 2600) => {
    window.clearTimeout(bubbleTimer.current);
    setBubble({ text, key: performance.now() });
    bubbleTimer.current = window.setTimeout(() => setBubble(null), ms);
  };

  useEffect(() => {
    const r = root.current, p = pet.current, b = body.current, e = eyes.current, f = flame.current;
    if (!r || !p || !b || !e || !f) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let petH = p.offsetHeight;
    let lo = TOP_GAP, hi = window.innerHeight - petH - BOTTOM_GAP;
    let y = 0, v = 0, raf = 0, first = true;
    let px = window.innerWidth / 2, py = window.innerHeight / 2, eyesDirty = true;
    let lastActive = performance.now(), sleeping = false;
    let tops: number[] = [], petX = 0;

    const progress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };
    const target = () => lo + progress() * (hi - lo);

    const measure = () => {
      petH = p.offsetHeight;
      lo = TOP_GAP;
      hi = Math.max(lo, window.innerHeight - petH - BOTTOM_GAP);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setMarks(SECTIONS.flatMap(([id, label]) => {
        const el = document.getElementById(id);
        if (!el || max <= 0) return [];
        const pr = Math.min(1, Math.max(0, (el.getBoundingClientRect().top + window.scrollY) / max));
        return [{ id, label, y: lo + pr * (hi - lo) + petH / 2 }];
      }));
      tops = SECTIONS.map(([id]) => { const el = document.getElementById(id); return el ? el.getBoundingClientRect().top + window.scrollY : Infinity; });
      const pr = p.getBoundingClientRect();
      petX = pr.left + pr.width / 2;
      r.style.setProperty("--rail-top", `${lo + petH / 2}px`);
      r.style.setProperty("--rail-bottom", `${window.innerHeight - hi - petH / 2}px`);
    };

    const sectionNow = () => {
      const line = window.scrollY + window.innerHeight * .4;
      let hit = SECTIONS[0];
      SECTIONS.forEach((sec, i) => { if (tops[i] <= line) hit = sec; });
      return hit;
    };

    const frame = () => {
      raf = 0;
      const t = target();
      if (first || reduce) { y = t; v = 0; first = false; }
      else { v += (t - y) * .085; v *= .79; y += v; }

      const speed = Math.abs(v);
      const tilt = Math.max(-24, Math.min(24, v * 1.3));
      const stretch = Math.min(speed / 70, .14);
      p.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
      b.style.transform = `rotate(${tilt.toFixed(2)}deg) scale(${(1 - stretch * .6).toFixed(3)}, ${(1 + stretch).toFixed(3)})`;
      f.style.transform = `scaleY(${(.45 + Math.min(speed / 9, 1.5)).toFixed(3)})`;
      r.dataset.move = speed > .35 ? (v < 0 ? "up" : "down") : "";

      if (eyesDirty || speed > .05) {
        const cx = petX, cy = y + petH * .4;
        const dx = px - cx, dy = py - cy, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 160);
        e.style.transform = `translate(${(dx / d * 2.6 * k).toFixed(2)}px, ${(dy / d * 2 * k).toFixed(2)}px)`;
        eyesDirty = false;
      }

      if (speed > .02 || Math.abs(t - y) > .15) raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

    const wake = () => {
      lastActive = performance.now();
      if (sleeping) { sleeping = false; delete r.dataset.sleep; }
    };

    const onScroll = () => {
      wake();
      kick();
      const [id, label] = sectionNow();
      if (id !== current.current) {
        current.current = id;
        say(`→ ${label}`, 1500);
      }
    };
    const onPointer = (ev: PointerEvent) => { px = ev.clientX; py = ev.clientY; eyesDirty = true; wake(); kick(); };
    const onResize = () => { measure(); kick(); };

    measure();
    current.current = sectionNow()[0];
    kick();
    const nap = window.setInterval(() => {
      if (!sleeping && performance.now() - lastActive > SLEEP_AFTER) { sleeping = true; r.dataset.sleep = "1"; }
    }, 1000);
    // Page height settles after images and fonts load; re-measure the rail then.
    const late = window.setTimeout(onResize, 1200);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(nap);
      window.clearTimeout(late);
      window.clearTimeout(bubbleTimer.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const poke = () => {
    const r = root.current;
    if (!r) return;
    delete r.dataset.sleep;
    r.dataset.hop = "";
    void r.offsetWidth; // restart the hop animation on repeated clicks
    r.dataset.hop = "1";
    const sec = SECTIONS.find(x => x[0] === current.current) ?? SECTIONS[0];
    say(sec[2], 3200);
  };

  return (
    <div className={s.root} ref={root} aria-hidden="false">
      <span className={s.rail} aria-hidden="true" />
      {marks.map(m => (
        <a key={m.id} href={`#${m.id}`} className={s.mark} style={{ top: m.y }} aria-label={`Jump to ${m.label}`}>
          <span>{m.label}</span>
        </a>
      ))}

      <button type="button" className={s.pet} ref={pet} onClick={poke} aria-label="Bit, the scroll buddy. Click for a hint.">
        {bubble && <span key={bubble.key} className={s.bubble} role="status">{bubble.text}</span>}
        <span className={s.zzz} aria-hidden="true"><i>z</i><i>z</i><i>z</i></span>
        <div className={s.hop}>
          <div className={s.body} ref={body}>
            <svg viewBox="0 0 44 60" width="44" height="60" aria-hidden="true">
              <g className={s.flame} ref={flame}>
                <path className={s.flameOuter} d="M17 44 Q22 62 27 44 Z" />
                <path className={s.flameInner} d="M19.5 44 Q22 55 24.5 44 Z" />
              </g>
              <rect className={s.pack} x="14" y="36" width="16" height="9" rx="3.5" />
              <line className={s.ink} x1="22" y1="9" x2="22" y2="3.5" />
              <circle className={s.antenna} cx="22" cy="3" r="2.6" />
              <path className={s.arm} d="M6 25 Q1 29 3 34" />
              <path className={`${s.arm} ${s.armR}`} d="M38 25 Q43 29 41 34" />
              <rect className={s.shell} x="5" y="8.5" width="34" height="30" rx="13" />
              <rect className={s.visor} x="10.5" y="15" width="23" height="14" rx="7" />
              <g ref={eyes}>
                <g className={s.eyes}>
                  <ellipse className={s.eye} cx="17" cy="22" rx="2.5" ry="3" />
                  <ellipse className={s.eye} cx="27" cy="22" rx="2.5" ry="3" />
                </g>
              </g>
              <circle className={s.cheek} cx="11.5" cy="32" r="1.6" />
              <circle className={s.cheek} cx="32.5" cy="32" r="1.6" />
            </svg>
          </div>
        </div>
      </button>
    </div>
  );
}
