"use client";

import Image from "next/image";
import { useCallback, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import s from "./deck.module.css";

/* Intro photo deck: a stack of polaroids. Swipe/drag the top one away (or use the arrows / keys)
   and it flies off, then tucks in at the back of the pile. Drag is applied straight to the DOM. */

const PHOTOS = [
  { src: "/rui-jia-profile.webp", alt: "Rui-Jia Meng at a desk", pos: "50% 49%" },
  { src: "/rui-jia-cat.webp", alt: "Rui-Jia Meng holding a black and white cat", pos: "50% 40%" },
  { src: "/rui-jia-nyc-pair.webp", alt: "Rui-Jia Meng above the New York skyline", pos: "42% 50%" },
  { src: "/rui-jia-laptop.webp", alt: "Rui-Jia Meng looking at a laptop", pos: "50% 30%" },
];
const N = PHOTOS.length;
const THROW = 90; // px of drag that counts as a swipe

export default function PhotoDeck() {
  const [top, setTop] = useState(0);
  const [leaving, setLeaving] = useState<{ index: number; dir: 1 | -1; fx: number; fr: number; side: 1 | -1 } | null>(null);
  const drag = useRef<{ x: number; y: number; dx: number; el: HTMLElement; id: number } | null>(null);
  const busy = useRef(false);

  const go = useCallback((dir: 1 | -1, fx = 0, side: 1 | -1 = 1) => {
    if (busy.current) return;
    busy.current = true;
    if (dir === 1) {
      // current card flies off, next one rises
      setLeaving({ index: top, dir: 1, fx, fr: fx ? fx * .06 : -2, side });
      setTop(t => (t + 1) % N);
    } else {
      // previous card comes back from the side onto the top
      const prev = (top - 1 + N) % N;
      setLeaving({ index: prev, dir: -1, fx: 0, fr: -2, side: -1 });
      setTop(prev);
    }
    window.setTimeout(() => { setLeaving(null); busy.current = false; }, 620);
  }, [top]);

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (busy.current || e.button !== 0) return;
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, dx: 0, el, id: e.pointerId };
    el.dataset.drag = "1";
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    d.dx = e.clientX - d.x;
    const dy = (e.clientY - d.y) * .25;
    d.el.style.transform = `translate3d(${d.dx}px, ${dy}px, 0) rotate(${d.dx * .06}deg)`;
  };
  const onUp = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    delete d.el.dataset.drag;
    d.el.style.transform = "";
    if (Math.abs(d.dx) > THROW) go(1, d.dx, d.dx < 0 ? -1 : 1);
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  };

  return (
    <div className={s.deck} role="region" aria-roledescription="carousel" aria-label="Photos of Rui-Jia" tabIndex={0} onKeyDown={onKey}>
      <div className={s.stack}>
        {PHOTOS.map((p, i) => {
          const depth = (i - top + N) % N; // 0 = top card
          const isLeaving = leaving?.index === i;
          return (
            <figure
              key={p.src}
              className={s.card}
              data-depth={depth}
              data-leave={isLeaving ? (leaving!.dir === 1 ? "out" : "in") : undefined}
              aria-hidden={depth !== 0}
              style={isLeaving ? { "--fx": `${leaving!.fx}px`, "--fr": `${leaving!.fr}deg`, "--side": leaving!.side } as CSSProperties : undefined}
              onPointerDown={depth === 0 ? onDown : undefined}
              onPointerMove={depth === 0 ? onMove : undefined}
              onPointerUp={depth === 0 ? onUp : undefined}
              onPointerCancel={depth === 0 ? onUp : undefined}
            >
              <div className={s.photo}>
                <Image src={p.src} alt={p.alt} fill sizes="(max-width: 600px) 80vw, 400px" quality={82} draggable={false} style={{ objectPosition: p.pos }} priority={i === 0} />
              </div>
            </figure>
          );
        })}
      </div>

      <div className={s.controls}>
        <button type="button" onClick={() => go(-1)} aria-label="Previous photo">←</button>
        <div className={s.dots} aria-live="polite">
          {PHOTOS.map((p, i) => <i key={p.src} data-on={i === top || undefined} />)}
          <span className={s.count}>{String(top + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}</span>
        </div>
        <button type="button" onClick={() => go(1)} aria-label="Next photo">→</button>
      </div>
      <p className={s.hint} aria-hidden="true">DRAG TO SHUFFLE</p>
    </div>
  );
}
