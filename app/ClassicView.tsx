"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { workProjects } from "./Projects";
import s from "./classic.module.css";

/* "Classic" mode: a calm, document-style résumé page with a few creative touches —
   timeline, project cards, game thumbnails, scroll-spy contents with a sliding marker. */

type Job = { period: string; company: string; role: string; status?: string; points: string[]; stack: string[] };
type Game = { id: string; title: string; tagline: string; meta: string; cover: string; points: string[]; stack: string[] };

const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const nice = (t: string) => t.charAt(0) + t.slice(1).toLowerCase().replace(/ — /, " – ");

export default function ClassicView({ experience, games, skills }: { experience: Job[]; games: Game[]; skills: string[][] }) {
  const toc = [
    { id: "c-about", label: "About" },
    { id: "c-experience", label: "Experience" },
    { id: "c-projects", label: "Projects" },
    { id: "c-games", label: "Games" },
    { id: "c-education", label: "Education" },
    { id: "c-skills", label: "Skills" },
  ];
  const [active, setActive] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll-spy + reading progress (progress bar written directly, no re-render).
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * .32;
      let cur = 0;
      toc.forEach((t, i) => { const el = document.getElementById(t.id); if (el && el.getBoundingClientRect().top <= line) cur = i; });
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max - window.scrollY < 4) cur = toc.length - 1;
      setActive(cur);
      setShowTop(window.scrollY > 600);
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // Gentle fade-up as blocks enter the viewport.
    const items = root.current?.querySelectorAll<HTMLElement>("[data-reveal]") ?? [];
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.setAttribute("data-in", ""); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -6% 0px", threshold: .01 });
    items.forEach(el => io.observe(el));

    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); io.disconnect(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const current = experience[0];

  return (
    <div className={s.page} ref={root}>
      <div className={s.progress} ref={bar} aria-hidden="true" />
      <div className={s.glow} aria-hidden="true" />

      <aside className={s.toc} aria-label="Contents">
        <p>Contents</p>
        <ul style={{ ["--i" as string]: active }}>
          <i className={s.marker} aria-hidden="true" />
          {toc.map((t, i) => (
            <li key={t.id}>
              <a href={`#${t.id}`} data-on={active === i || undefined}>
                <small>{String(i + 1).padStart(2, "0")}</small>{t.label}
              </a>
            </li>
          ))}
        </ul>
        <a className={s.tocCta} href="/Rui-Jia_Meng_Resume.pdf" target="_blank" rel="noreferrer">Résumé PDF ↗</a>
      </aside>

      <div className={s.col}>
        <header className={s.header}>
          <div className={s.idRow}>
            <div className={s.avatar}>
              <Image src="/rui-jia-profile.webp" alt="" fill sizes="72px" style={{ objectPosition: "50% 35%" }} />
            </div>
            <div className={s.idText}>
              <h1>Rui-Jia Meng<span className={s.dot}>.</span></h1>
              <p className={s.status}><i aria-hidden="true" />{current.role} at {current.company}</p>
            </div>
            <a className={s.cta} href="/Rui-Jia_Meng_Resume.pdf" target="_blank" rel="noreferrer">View résumé <span aria-hidden="true">↗</span></a>
          </div>
          <p className={s.contact}>
            <a href="mailto:ruijiameng123@gmail.com">ruijiameng123@gmail.com</a>
            <i>/</i><a href="https://www.linkedin.com/in/rui-jia-meng-347088239/" target="_blank" rel="noreferrer">LinkedIn</a>
            <i>/</i><span>Montréal, QC</span>
            <i>/</i><span>EN · FR · 中文</span>
          </p>
        </header>

        <section id="c-about" className={s.section} data-reveal>
          <h2><b>//</b> About</h2>
          <p className={s.lead}>I build internal tools, AI workflows and data platforms — and I draw and make games on the side.</p>
          <p>I’m a Montréal-based software engineer with a data platform background. I connect APIs, databases, spreadsheets and business systems into reliable workflows, then build the applications and AI features that put that data to work.</p>
          <p>Before that: embedded-device testing at Boston Scientific and full-stack work across a few teams. Outside work, the same curiosity goes into graphite portraits, small games, and whatever I’m learning next.</p>
        </section>

        <section id="c-experience" className={s.section}>
          <h2 data-reveal><b>//</b> Experience</h2>
          <ol className={s.timeline}>
            {experience.map((j, i) => (
              <li key={`${j.company}-${j.role}`} className={s.job} data-now={i === 0 || undefined} data-reveal>
                <div className={s.entryHead}>
                  <h3>{j.role}</h3>
                  <time>{nice(j.period)}</time>
                </div>
                <p className={s.sub}>{j.company}</p>
                <ul className={s.points}>{j.points.map(p => <li key={p}>{p}</li>)}</ul>
                <div className={s.tags}>{j.stack.map(t => <span key={t}>{t}</span>)}</div>
              </li>
            ))}
          </ol>
        </section>

        <section id="c-projects" className={s.section}>
          <h2 data-reveal><b>//</b> Projects</h2>
          <div className={s.cards}>
            {workProjects.map(p => (
              <article key={p.id} className={s.card} data-reveal>
                <div className={s.cardTop}><b>{p.id}</b><span>{p.kinds}</span></div>
                <h3>{p.title}</h3>
                <p className={s.sub}>{p.where}</p>
                <p className={s.cardLine}>{p.line}</p>
                <div className={s.tags}>{p.stack.map(t => <span key={t}>{t}</span>)}</div>
              </article>
            ))}
          </div>
        </section>

        <section id="c-games" className={s.section}>
          <h2 data-reveal><b>//</b> Games</h2>
          <div className={s.games}>
            {games.map(g => (
              <article key={g.id} className={s.game} data-reveal>
                <div className={s.thumb}><Image src={g.cover} alt="" fill sizes="132px" /></div>
                <div>
                  <div className={s.entryHead}>
                    <h3>{g.title}</h3>
                    <time>{nice(g.meta.split(" · ")[0])}</time>
                  </div>
                  <p className={s.sub}>{g.tagline}</p>
                  <div className={s.tags}>{g.stack.map(t => <span key={t}>{t}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="c-education" className={s.section} data-reveal>
          <h2><b>//</b> Education</h2>
          <div className={s.degree}>
            <div className={s.crest} aria-hidden="true">M</div>
            <div>
              <div className={s.entryHead}>
                <h3>Bachelor of Software Engineering</h3>
                <time>May 2026</time>
              </div>
              <p className={s.sub}>McGill University · Minor in Statistics · Montréal, QC</p>
            </div>
          </div>
        </section>

        <section id="c-skills" className={s.section} data-reveal>
          <h2><b>//</b> Skills</h2>
          <div className={s.skillGrid}>
            {skills.map(([label, items]) => (
              <div key={label} className={s.skillRow}>
                <p className={s.label}>{label}</p>
                <div className={s.chips}>{items.split(" · ").map(i => <span key={i}>{i}</span>)}</div>
              </div>
            ))}
          </div>
        </section>

        <footer className={s.foot}>
          <span>© 2026 Rui-Jia Meng</span>
          <a href="mailto:ruijiameng123@gmail.com">Say hello ↗</a>
        </footer>
      </div>

      <a href="#c-about" className={s.top} data-show={showTop || undefined} onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>↑ Top</a>
    </div>
  );
}
