"use client";

import Image from "next/image";
import { workProjects } from "./Projects";
import Pet from "./Pet";
import PhotoDeck from "./PhotoDeck";
import ClassicView from "./ClassicView";
import ViewSwitch, { type View } from "./ViewSwitch";
import { memo, useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent, type WheelEvent } from "react";
import { ArrowDownRight, ArrowUpRight, ChevronLeft, ChevronRight, Gamepad2, Link, Mail, Radio, Sparkles, Terminal, X } from "lucide-react";
import styles from "./neo.module.css";

const experience = [
  {
    period: "NOV 2026 — PRESENT",
    company: "Gestion Zagora",
    role: "Software Engineer II",
    status: "NOW",
    points: [
      "Design and build AI workflow pipelines that use LLMs and MCP-based tooling to automate extraction, transformation, and validation of data from property-management ERPs (Hopem, BuildingStack), APIs, and spreadsheets into BigQuery.",
      "Lead development of a TypeScript leasing application on Google Cloud Run that centralizes unit availability, lease status, renewals, and operational data into one workflow tool for leasing teams.",
      "Implement AI features across internal tools and operational workflows, integrating LLM-assisted processing into production systems to cut repetitive manual work.",
      "Build full-stack internal applications and dashboards that turn centralized financial and unit-level data into practical interfaces for day-to-day operations.",
      "Develop report-generation applications and automated management reports with scheduled refreshes and consistent metrics.",
    ],
    stack: ["TypeScript", "Cloud Run", "LLMs", "MCP", "BigQuery"],
  },
  {
    period: "MAY — NOV 2026",
    company: "Gestion Zagora",
    role: "Data Platform Engineer",
    status: "ARCHIVE",
    points: [
      "Designed and maintained production Python and SQL ETL/ELT pipelines integrating property-management platforms, CRM data, APIs, and Google Sheets across thousands of residential units and multiple portfolios.",
      "Architected BigQuery databases and models — partitioned tables, historical snapshots, reference datasets, and reporting layers for leasing, renewals, rented units, and property operations.",
      "Improved warehouse performance, cost efficiency, and reliability through partitioning, efficient write patterns, historical-storage design, and data-quality controls.",
    ],
    stack: ["Python", "SQL", "BigQuery", "GCP", "ETL/ELT"],
  },
  {
    period: "JUN — OCT 2024",
    company: "Boston Scientific",
    role: "R&D Test Engineer Intern",
    status: "ARCHIVE",
    points: [
      "Conducted functional and system testing for the SmartFreeze 5.0 medical device, supporting compliance with software quality and performance standards.",
      "Developed automated C test scripts for an STM32-based custom board to validate hardware functionality and improve test reliability.",
      "Wrote Python test scripts to reproduce hardware–software integration failures, documented defects in Jira, and worked with cross-functional engineers to troubleshoot root causes and verify fixes.",
    ],
    stack: ["C", "Python", "STM32", "Embedded", "Jira"],
  },
  {
    period: "MAY — SEP 2023",
    company: "Ren Ren Inc.",
    role: "Software / Data Analyst Intern",
    status: "ARCHIVE",
    points: [
      "Built Python data-processing workflows with Pandas and NumPy to clean, organize, and analyze information used for planning and resource matching.",
      "Worked with MySQL, Spring MVC, and XML configuration to connect application logic with business-process and data-management requirements.",
      "Developed reusable scripts and design patterns that reduced repetitive work and improved the consistency of internal processes.",
    ],
    stack: ["Python", "Pandas", "MySQL", "Spring MVC"],
  },
  {
    period: "SEP 2022 — JAN 2024",
    company: "McGill CSSA",
    role: "Web Developer / Designer",
    status: "ARCHIVE",
    points: [
      "Built and maintained responsive web pages with HTML, CSS, and JavaScript, improving usability, navigation, and performance.",
      "Supported dynamic PHP backend features, including form-data handling and client–server integration; designed event graphics and communication materials.",
      "Automated repetitive team tasks with Python scripts, saving approximately 50 hours per month.",
    ],
    stack: ["JavaScript", "PHP", "HTML/CSS", "Python"],
  },
];

const sections = [
  ["intro","INTRO"],
  ["art","ART"],
  ["games","PROJECTS"],
  ["experience","EXPERIENCE"],
  ["education","EDUCATION"],
];

const skills = [
  ["LANGUAGES","Python · SQL · TypeScript · JavaScript · Java · C# · C/C++ · PHP"],
  ["DATA & CLOUD","ETL/ELT · data modeling · validation · data quality · REST APIs · Pandas · NumPy · BigQuery · GCP · Cloud Run · MySQL · PostgreSQL · AWS · Azure"],
  ["APPLICATIONS","React · Node.js / Express · Django · Spring Boot · HTML5 · CSS3 · LLM / AI integration · MCP · internal business applications"],
  ["ENGINEERING","Git · GitHub · GitLab · Linux · Bash · Jira · JUnit · pytest · Jest · integration testing · TDD"],
];

const marqueeItems = ["DATA ARCHITECTURE","FULL-STACK SYSTEMS","AUTOMATION","PRODUCT THINKING","QUALITY ENGINEERING"];

const artworks = [
  {src:"/art-round-house.webp",title:"Round House",meta:"ARCHITECTURE STUDY · GRAPHITE"},
  {src:"/art-windmill.webp",title:"The Windmill",meta:"STRUCTURE STUDY · GRAPHITE"},
  {src:"/art-renaissance-portrait.webp",title:"Quiet Gaze",meta:"PORTRAIT STUDY · GRAPHITE"},
  {src:"/art-mustached-portrait.webp",title:"Character I",meta:"PORTRAIT STUDY · GRAPHITE"},
  {src:"/art-elder-portrait.webp",title:"Character II",meta:"PORTRAIT STUDY · GRAPHITE"},
  {src:"/art-blue-profile.webp",title:"Blue Profile",meta:"LINE STUDY · INK"},
  {src:"/art-geometric-head.webp",title:"Planes of a Face",meta:"FORM STUDY · GRAPHITE"},
  {src:"/art-plush-bunny.webp",title:"Soft Things",meta:"OBJECT STUDY · GRAPHITE"},
  {src:"/art-tree-study.webp",title:"Old Growth",meta:"LANDSCAPE STUDY · INK"},
  {src:"/art-vintage-car.webp",title:"Vintage Machine",meta:"VEHICLE STUDY · GRAPHITE"},
  {src:"/art-backpack.webp",title:"Packed",meta:"OBJECT STUDY · BLUE PENCIL"},
  {src:"/art-horse.webp",title:"Equine",meta:"ANIMAL STUDY · BLUE PENCIL"},
  {src:"/art-rabbit.webp",title:"Field Rabbit",meta:"ANIMAL STUDY · GRAPHITE"},
  {src:"/art-cat.webp",title:"Familiar",meta:"ANIMAL STUDY · BLUE PENCIL"},
  {src:"/art-dog.webp",title:"Companion",meta:"ANIMAL STUDY · GRAPHITE"},
  {src:"/art-mug.webp",title:"Morning Object",meta:"VALUE STUDY · GRAPHITE"},
  {src:"/art-still-life.webp",title:"Vessel / Form",meta:"STILL LIFE · GRAPHITE"},
  {src:"/art-house.webp",title:"House Under Trees",meta:"ARCHITECTURE STUDY · BLUE PENCIL"},
  {src:"/art-squash.webp",title:"Curves I",meta:"FORM STUDY · GRAPHITE"},
  {src:"/art-vegetables.webp",title:"Curves II",meta:"FORM STUDY · GRAPHITE"},
  {src:"/art-pineapple.webp",title:"Surface / Pattern",meta:"TEXTURE STUDY · GRAPHITE"},
  {src:"/art-symbolic-birds.webp",title:"Two Figures / One Heart",meta:"SYMBOLIC STUDY · INK"},
  {src:"/art-think-collage.webp",title:"Think Before",meta:"MIXED MEDIA · COLLAGE"},
  {src:"/art-noir-collage.webp",title:"Nocturne",meta:"MIXED MEDIA · INK / COLLAGE"},
];

const games = [
  {
    id: "GAME_01",
    cover: "/games/art/ogre-heist-cover.webp",
    title: "Ogre Heist",
    tagline: "Rob the ogres. They plan, you improvise.",
    meta: "UNITY 6 · FIRST-PERSON STEALTH",
    body: "Each ogre runs a hierarchical task network planner. It picks a goal, decomposes it into a plan, and re-plans the moment the world changes — spot the player and it decides on the spot whether to charge or solve a ballistic arc and throw a boulder. The panel on the right of the screen is the planner’s live task list, not decoration.",
    points: [
      "Ten stages that each change the problem — fog, one-life runs, ninety-second timers, five ogres under a blood moon.",
      "Every sound synthesized at runtime; every piece of UI drawn procedurally. No imported audio or interface art anywhere.",
    ],
    stack: ["Unity 6", "C#", "HTN planning", "Procedural audio", "Ballistics"],
    shots: [
      {src:"/games/art/ogre-1-gameplay.webp",caption:"Ogres hunting — planner task list on the right"},
      {src:"/games/art/ogre-2-stages.webp",caption:"Ten stages, thirty medals"},
      {src:"/games/art/ogre-3-briefing.webp",caption:"Stage briefing"},
      {src:"/games/art/ogre-4-results.webp",caption:"Run results"},
      {src:"/games/art/ogre-5-title.webp",caption:"Title screen"},
    ],
  },
  {
    id: "GAME_02",
    cover: "/games/art/cover-pathfinder.svg",
    title: "Visibility Graph Pathfinder",
    tagline: "Agents that route around obstacles they have never seen before.",
    meta: "UNITY · NAVIGATION SANDBOX",
    body: "A navigation sandbox built on a reduced visibility graph. Obstacles are inflated by the agent’s radius so the agent can be treated as a point, boundaries are inset, and the exterior corners of the inflated geometry become graph nodes — then the shortest route is searched across the visible edges between them.",
    points: [
      "Two solvers side by side: a naive reduced visibility graph, and a terrain-aware variant that weights routes by the ground they cross.",
      "Levels and obstacle fields are generated at runtime, so every run is a graph the solver has not seen before.",
    ],
    stack: ["Unity", "C#", "Visibility graphs", "Computational geometry"],
    shots: [],
  },
  {
    id: "GAME_03",
    cover: "/games/art/cover-pinball.svg",
    title: "Pinball, From Scratch",
    tagline: "A physics table with no physics engine.",
    meta: "UNITY · CUSTOM SIMULATION",
    body: "A pinball table where the engine is switched off. Ball motion, collision detection and bounce response are all written by hand — the simulation runs in two dimensions with its own restitution, rolling damping, speed clamping and table tilt, against paddles and cylinder, triangle and border obstacles.",
    points: [
      "Collision response derived from scratch against each obstacle type rather than delegated to rigidbodies.",
      "Built on a custom parametric primitive library — cones, cubes, cylinders, planes and prisms generated in-editor with their own geometry math.",
    ],
    stack: ["Unity", "C#", "Custom collision", "Procedural meshes"],
    shots: [],
  },
  {
    id: "GAME_04",
    cover: "/games/art/cover-platformer.svg",
    title: "Platform Thrower",
    tagline: "You can’t go back. Build the way forward.",
    meta: "UNITY · FIRST-PERSON PLATFORMER",
    body: "A first-person platformer where the level is incomplete on purpose. Pick objects up, throw them across a gap, and the thrown object becomes the platform you land on — the arc has to be read in flight, because a wall closes in behind you and never stops advancing.",
    points: [
      "A chase block tracks the player and seals off everything behind, so a bad throw cannot be walked back.",
      "Kill zones, a pickup-and-throw inventory, and a win state, on a hand-painted terrain.",
    ],
    stack: ["Unity", "C#", "Projectile motion", "First-person controller"],
    shots: [],
  },
  {
    id: "GAME_05",
    cover: "/games/art/cover-randomwalk.svg",
    title: "Motion Strategies",
    tagline: "The avatar doesn’t know how it moves.",
    meta: "JAVA · SWING · FULLY UNIT-TESTED",
    body: "A Swing game built around the strategy pattern. How the avatar moves is an interface, not a method — a random linear drift and a random step walk both satisfy it, so the movement can be swapped underneath the avatar without the avatar, the obstacles, or the render loop knowing anything changed.",
    points: [
      "Every class ships with a JUnit test — avatar, direction, obstacles, panel and both strategies.",
      "The avatar takes an injected random source, so behaviour that is random at play time is deterministic under test.",
    ],
    stack: ["Java", "Swing", "JUnit 5", "Strategy pattern"],
    shots: [],
  },
  {
    id: "GAME_06",
    cover: "/games/art/cover-spacecombat.svg",
    title: "Cold Orbit",
    tagline: "Commit your orders. Live with them.",
    meta: "UNITY · TURN-BASED TACTICS",
    body: "Tactical space combat played on a hex board. Both fleets plot their turn in full — movement, facing and fire — and only then does the turn resolve, so an engagement is won by reading where the enemy is going rather than reacting to where it currently sits.",
    points: [
      "Ships carry heading and momentum, so a move is a commitment — coming about costs a turn, and overshooting leaves a flank open.",
      "Weapons resolve by firing arc and range, which makes positioning the whole game: the shot is plotted against where a target will be.",
    ],
    stack: ["Unity", "C#", "Turn-based tactics", "Hex grid"],
    shots: [],
  },
];

const allShots = games.flatMap(game=>game.shots.map(shot=>({...shot,game:game.title})));

/* Work / Games switch. Its own component, so toggling re-renders only this section. */
const LabSection = memo(function LabSection({onOpenGame}:{onOpenGame:(index:number,trigger:HTMLButtonElement)=>void}){
  const [lab,setLab]=useState<"work"|"games">("work");
  return (
  <section className={styles.games} id="games">
    <div className={styles.gamesIntro}>
      <div>
        <p>03 // {lab==="work"?"PROJECTS":"GAMES_LAB"}</p>
        <div className={styles.labTitle}>
          <h2 key={lab} className={styles.labHeading}>{lab==="work"?<>Projects<span>.</span></>:<>Built to <span>play.</span></>}</h2>
          <div className={styles.labToggle} role="tablist" aria-label="Show projects or games" data-mode={lab}>
            <i aria-hidden="true"/>
            <button type="button" role="tab" id="lab-tab-work" aria-controls="lab-work" aria-selected={lab==="work"} onClick={()=>setLab("work")}>Projects <small>{String(workProjects.length).padStart(2,"0")}</small></button>
            <button type="button" role="tab" id="lab-tab-games" aria-controls="lab-games" aria-selected={lab==="games"} onClick={()=>setLab("games")}>Games <small>{String(games.length).padStart(2,"0")}</small></button>
          </div>
        </div>
      </div>
      <div>
        <div className={styles.labStatus}><i/><span>LAB STATUS</span><b>{lab==="work"?`${String(workProjects.length).padStart(2,"0")} PROJECTS · SHIPPED`:`${String(games.length).padStart(2,"0")} BUILDS · SELECT ONE`}</b></div>
      </div>
    </div>
    <div className={styles.labStage}>
      <span key={lab} className={styles.labWipe} aria-hidden="true"/>
      <div className={`${styles.gameGrid} ${styles.labPanel}`} id="lab-work" role="tabpanel" aria-labelledby="lab-tab-work" data-active={lab==="work"||undefined} inert={lab!=="work"}>
        {workProjects.map(item=><article className={`${styles.gameTile} ${styles.workTile}`} key={item.id}>
          <span className={styles.tileBody}>
            <small>{item.id} <i/> {item.where.toUpperCase()} · {item.kinds}</small>
            <b>{item.title}</b>
            <em>{item.line}</em>
            <span className={styles.tileStack}>{item.stack.map(tech=><span key={tech}>{tech}</span>)}</span>
          </span>
        </article>)}
      </div>
      <div className={`${styles.gameGrid} ${styles.labPanel}`} id="lab-games" role="tabpanel" aria-labelledby="lab-tab-games" data-active={lab==="games"||undefined} inert={lab!=="games"}>
        {games.map((item,index)=><button className={styles.gameTile} key={item.id} onClick={event=>onOpenGame(index,event.currentTarget)} aria-label={`Open ${item.title} details`}>
          <span className={styles.tileCover}>
            <Image src={index===0&&item.shots[0]?item.shots[0].src:item.cover} alt="" fill sizes="(max-width: 600px) 92px, 160px"/>
          </span>
          <span className={styles.tileBody}>
            <small>{item.id.replace("GAME_","")} <i/> {item.meta}</small>
            <b>{item.title}</b>
            <em>{item.tagline}</em>
            <span className={styles.tileStack}>{item.stack.slice(0,3).map(tech=><span key={tech}>{tech}</span>)}</span>
          </span>
          <ArrowUpRight className={styles.tileArrow} size={18}/>
        </button>)}
      </div>
    </div>
  </section>
  );
});

/* Experience with an Expanded / Compact switch. Compact = one horizontally scrollable row. */
const ExperienceSection = memo(function ExperienceSection(){
  const [mode,setMode]=useState<"full"|"compact">("full");
  const rail=useRef<HTMLDivElement>(null);
  const section=useRef<HTMLElement>(null);
  const pick=(next:"full"|"compact")=>{
    if(next===mode)return;
    setMode(next);
    // Keep the section in view when the page gets shorter.
    requestAnimationFrame(()=>{const el=section.current;if(el&&el.getBoundingClientRect().top<0)el.scrollIntoView({behavior:"instant" as ScrollBehavior});});
  };
  const step=(dir:number)=>{const r=rail.current;if(r)r.scrollBy({left:dir*(r.clientWidth*.8),behavior:"smooth"});};
  return (
    <section className={styles.experience} id="experience" ref={section}>
      <header>
        <div>
          <p>04 // EXPERIENCE</p>
          <div className={styles.labTitle}>
            <h2>Experience.</h2>
            <div className={`${styles.labToggle} ${styles.expToggle}`} role="tablist" aria-label="Experience layout" data-mode={mode==="compact"?"games":"work"}>
              <i aria-hidden="true"/>
              <button type="button" role="tab" aria-selected={mode==="full"} onClick={()=>pick("full")}>Expanded</button>
              <button type="button" role="tab" aria-selected={mode==="compact"} onClick={()=>pick("compact")}>Compact</button>
            </div>
          </div>
        </div>
        <p>Software engineering across AI workflows, data platforms, medical devices, and the web.</p>
      </header>
      {mode==="full"?
      <div className={`${styles.experienceList} ${styles.expSwap}`} key="full">{experience.map((job,i)=>
        <article key={`${job.company}-${job.role}`}>
          <div className={styles.expMeta}>
            <span>{String(i+1).padStart(2,"0")}</span>
            <time>{job.period}</time>
          </div>
          <div className={styles.expBody}>
            <h3>{job.company}</h3>
            <p>{job.role}</p>
            <ul>{job.points.map(point=><li key={point}>{point}</li>)}</ul>
          </div>
          <div className={styles.expAside}>
            <i>{job.status}</i>
            <div className={styles.expStack}>{job.stack.map(tech=><span key={tech}>{tech}</span>)}</div>
          </div>
        </article>
      )}</div>
      :
      <div className={`${styles.expCompact} ${styles.expSwap}`} key="compact">
        <div className={styles.expRail} ref={rail} tabIndex={0} aria-label="Experience, scroll sideways">
          {experience.map((job,i)=>
            <article key={`${job.company}-${job.role}`} className={styles.expCard}>
              <div className={styles.expCardTop}><span>{String(i+1).padStart(2,"0")}</span><i data-now={job.status==="NOW"||undefined}>{job.status}</i></div>
              <time>{job.period}</time>
              <h3>{job.company}</h3>
              <p>{job.role}</p>
              <div className={styles.expStack}>{job.stack.map(tech=><span key={tech}>{tech}</span>)}</div>
            </article>
          )}
        </div>
        <div className={styles.expNav}>
          <button type="button" onClick={()=>step(-1)} aria-label="Scroll left"><ChevronLeft size={18}/></button>
          <button type="button" onClick={()=>step(1)} aria-label="Scroll right"><ChevronRight size={18}/></button>
        </div>
      </div>}
    </section>
  );
});

export default function Home(){
  const [scroll,setScroll]=useState(0);
  const [activeSection,setActiveSection]=useState("top");
  const [menuOpen,setMenuOpen]=useState(false);
  const [localTime,setLocalTime]=useState<string|null>(null);
  const [selectedArt,setSelectedArt]=useState<number|null>(null);
  const [selectedShot,setSelectedShot]=useState<number|null>(null);
  const page=useRef<HTMLElement>(null);
  const artRail=useRef<HTMLDivElement>(null);
  const [selectedGame,setSelectedGame]=useState<number|null>(null);
  const [view,setView]=useState<View>("creative");
  useEffect(()=>{
    const q=new URLSearchParams(location.search).get("view");
    const saved=q==="classic"||q==="creative"?q:localStorage.getItem("view");
    if(saved==="classic")setView("classic");
  },[]);
  useEffect(()=>{
    localStorage.setItem("view",view);
    document.documentElement.dataset.view=view;
  },[view]);
  const gameTrigger=useRef<HTMLElement|null>(null);
  const artPauseUntil=useRef(0);
  const artDrag=useRef({active:false,x:0,left:0});
  const railControls=useRef<{play:()=>void;stop:()=>void}|null>(null);
  const lastTrigger=useRef<HTMLElement|null>(null);

  const showArt=useCallback((index:number)=>{
    setSelectedArt((index+artworks.length)%artworks.length);
  },[]);

  /* Lightbox: scroll lock, keyboard navigation, focus restore. */
  useEffect(()=>{
    if(selectedArt===null)return;
    const onKey=(event:KeyboardEvent)=>{
      if(event.key==="Escape")setSelectedArt(null);
      if(event.key==="ArrowRight")showArt(selectedArt+1);
      if(event.key==="ArrowLeft")showArt(selectedArt-1);
    };
    window.addEventListener("keydown",onKey);
    return()=>{
      window.removeEventListener("keydown",onKey);
    };
  },[selectedArt,showArt]);

  useEffect(()=>{
    if(selectedArt===null)lastTrigger.current?.focus();
  },[selectedArt]);

  /* Screenshot viewer: scroll lock + escape to close. */
  useEffect(()=>{
    if(selectedShot===null)return;
    const onKey=(event:KeyboardEvent)=>{
      if(event.key==="Escape")setSelectedShot(null);
      if(event.key==="ArrowRight")setSelectedShot(i=>((i??0)+1)%allShots.length);
      if(event.key==="ArrowLeft")setSelectedShot(i=>((i??0)-1+allShots.length)%allShots.length);
    };
    window.addEventListener("keydown",onKey);
    return()=>{window.removeEventListener("keydown",onKey)};
  },[selectedShot]);

  /* Game detail panel: yields the keyboard to the screenshot viewer while that is open. */
  useEffect(()=>{
    if(selectedGame===null||selectedShot!==null)return;
    const onKey=(event:KeyboardEvent)=>{
      if(event.key==="Escape")setSelectedGame(null);
      if(event.key==="ArrowRight")setSelectedGame(i=>((i??0)+1)%games.length);
      if(event.key==="ArrowLeft")setSelectedGame(i=>((i??0)-1+games.length)%games.length);
    };
    window.addEventListener("keydown",onKey);
    return()=>{window.removeEventListener("keydown",onKey)};
  },[selectedGame,selectedShot]);

  useEffect(()=>{
    if(selectedGame===null)gameTrigger.current?.focus();
  },[selectedGame]);

  /* Mobile menu: scroll lock + escape to close. */
  useEffect(()=>{
    if(!menuOpen)return;
    const onKey=(event:KeyboardEvent)=>{if(event.key==="Escape")setMenuOpen(false)};
    const onResize=()=>{if(window.innerWidth>900)setMenuOpen(false)};
    window.addEventListener("keydown",onKey);
    window.addEventListener("resize",onResize);
    return()=>{
      window.removeEventListener("keydown",onKey);
      window.removeEventListener("resize",onResize);
    };
  },[menuOpen]);

  useEffect(()=>{
    const dialog = selectedShot!==null || selectedArt!==null
      ? document.querySelector<HTMLElement>(`.${styles.artLightbox}`)
      : selectedGame!==null
        ? document.querySelector<HTMLElement>(`.${styles.gamePanel}`)
        : menuOpen ? document.getElementById("mobile-menu") : null;
    if(!dialog)return;
    const previous=document.activeElement as HTMLElement|null;
    const controls=()=>Array.from(dialog.querySelectorAll<HTMLElement>('button, a[href], [tabindex="0"]'));
    controls()[0]?.focus();
    const trap=(event:KeyboardEvent)=>{
      if(event.key!=="Tab")return;
      const items=controls(),first=items[0],last=items[items.length-1];
      if(event.shiftKey&&(document.activeElement===first||!dialog.contains(document.activeElement))){event.preventDefault();last?.focus()}
      else if(!event.shiftKey&&(document.activeElement===last||!dialog.contains(document.activeElement))){event.preventDefault();first?.focus()}
    };
    document.addEventListener("keydown",trap);
    return()=>{document.removeEventListener("keydown",trap);if(previous?.isConnected)previous.focus()};
  },[selectedArt!==null,selectedShot!==null,selectedGame!==null,menuOpen]);

  const overlayOpen=selectedArt!==null||selectedShot!==null||selectedGame!==null||menuOpen;
  useEffect(()=>{
    if(!overlayOpen)return;
    const previous=document.body.style.overflow;
    document.body.style.overflow="hidden";
    return()=>{document.body.style.overflow=previous};
  },[overlayOpen]);

  /* Montréal clock. Starts null so the server and first client render match. */
  useEffect(()=>{
    const tick=()=>setLocalTime(new Intl.DateTimeFormat("en-CA",{
      timeZone:"America/Toronto",hour:"2-digit",minute:"2-digit",hour12:false,
    }).format(new Date()));
    tick();
    const id=setInterval(tick,30_000);
    return()=>clearInterval(id);
  },[]);

  /* Scroll progress + hero parallax, coalesced into one frame per scroll burst. */
  useEffect(()=>{
    let frame=0;
    const update=()=>{
      frame=0;
      const y=window.scrollY;
      const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
      setScroll(Math.min(1,y/max));
      page.current?.style.setProperty("--parallax-reverse",`${Math.max(y*-.035,-45)}px`);
    };
    const onScroll=()=>{if(!frame)frame=requestAnimationFrame(update)};
    update();
    window.addEventListener("scroll",onScroll,{passive:true});
    return()=>{window.removeEventListener("scroll",onScroll);if(frame)cancelAnimationFrame(frame)};
  },[]);

  /* Reveal on enter, then stop observing — replaying it on every pass reads as flicker. */
  useEffect(()=>{
    const selector=[styles.introVisual,styles.introCopy,styles.artHead,styles.artPiece,styles.gamesIntro,styles.gameTile,styles.experience,styles.degree,styles.skills,styles.footerMain].map(name=>`.${name}`).join(",");
    const items=document.querySelectorAll<HTMLElement>(selector);
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      entry.target.classList.add(styles.revealed);
      observer.unobserve(entry.target);
    }),{threshold:.01,rootMargin:"0px 0px -8% 0px"});
    items.forEach((item,index)=>{
      item.classList.add(styles.reveal);
      item.style.setProperty("--reveal-delay",`${(index%4)*70}ms`);
      observer.observe(item);
    });
    return()=>observer.disconnect();
  },[]);

  /* Active nav section. */
  useEffect(()=>{
    const targets=document.querySelectorAll<HTMLElement>("section[id], footer[id]");
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting)setActiveSection(entry.target.id);
    }),{rootMargin:"-30% 0px -58% 0px",threshold:0});
    targets.forEach(target=>observer.observe(target));
    return()=>observer.disconnect();
  },[]);

  /* Pointer light: eased toward the cursor and moved with a transform, so it composites
     instead of repainting a full-viewport gradient on every pointer event. */
  useEffect(()=>{
    const host=page.current;
    if(!host||!window.matchMedia("(pointer: fine)").matches)return;
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    let targetX=window.innerWidth/2,targetY=window.innerHeight/2;
    let x=targetX,y=targetY,frame=0;
    const tick=()=>{
      x+=(targetX-x)*.12;
      y+=(targetY-y)*.12;
      host.style.setProperty("--x",`${x.toFixed(1)}px`);
      host.style.setProperty("--y",`${y.toFixed(1)}px`);
      frame=Math.abs(targetX-x)>.5||Math.abs(targetY-y)>.5?requestAnimationFrame(tick):0;
    };
    const onMove=(event:globalThis.PointerEvent)=>{
      targetX=event.clientX;
      targetY=event.clientY;
      if(!frame)frame=requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove",onMove,{passive:true});
    return()=>{window.removeEventListener("pointermove",onMove);if(frame)cancelAnimationFrame(frame)};
  },[]);

  /* Infinite art rail. The loop only runs while the rail is on screen and the tab is
     visible — otherwise it burns a frame budget nobody can see. */
  useEffect(()=>{
    const rail=artRail.current;
    const sequence=rail?.querySelector<HTMLElement>("[data-art-sequence]");
    if(!rail||!sequence)return;
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    const start=parseFloat(getComputedStyle(rail).paddingLeft)||0;
    let loopWidth=sequence.offsetWidth;
    let position=start;
    let previous=0;
    let frame=0;
    let onScreen=false;
    rail.scrollLeft=position;
    const resize=new ResizeObserver(()=>{loopWidth=sequence.offsetWidth});
    resize.observe(sequence);
    const animate=(now:number)=>{
      frame=requestAnimationFrame(animate);
      const delta=Math.min(32,Math.max(0,now-previous));
      previous=now;
      if(loopWidth<=0)return;
      const held=artDrag.current.active||now<=artPauseUntil.current;
      if(held)position=rail.scrollLeft;
      else position+=delta*.2;
      if(position>=start+loopWidth)position-=loopWidth;
      else if(position<start-2)position+=loopWidth;
      rail.scrollLeft=position;
    };
    const play=()=>{
      if(frame||!onScreen||document.hidden)return;
      previous=performance.now();
      frame=requestAnimationFrame(animate);
    };
    const stop=()=>{if(frame)cancelAnimationFrame(frame);frame=0};
    railControls.current={play,stop};
    const gate=new IntersectionObserver(([entry])=>{
      onScreen=entry.isIntersecting;
      onScreen?play():stop();
    },{threshold:0});
    gate.observe(rail);
    const onVisibility=()=>{document.hidden?stop():play()};
    document.addEventListener("visibilitychange",onVisibility);
    return()=>{
      stop();
      railControls.current=null;
      resize.disconnect();
      gate.disconnect();
      document.removeEventListener("visibilitychange",onVisibility);
    };
  },[]);

  /* Freeze the rail while the lightbox is up. */
  useEffect(()=>{
    if(selectedArt===null)railControls.current?.play();
    else railControls.current?.stop();
  },[selectedArt]);

  const pauseArt=(duration=850)=>{artPauseUntil.current=performance.now()+duration};
  const wheelArt=(event:WheelEvent<HTMLDivElement>)=>{
    pauseArt();
    if(Math.abs(event.deltaY)>Math.abs(event.deltaX))event.currentTarget.scrollLeft+=event.deltaY*.9;
  };
  const startArtDrag=(event:PointerEvent<HTMLDivElement>)=>{
    pauseArt(1200);
    if(event.pointerType!=="mouse")return;
    artDrag.current={active:true,x:event.clientX,left:event.currentTarget.scrollLeft};
    event.currentTarget.dataset.dragging="true";
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const moveArtDrag=(event:PointerEvent<HTMLDivElement>)=>{
    if(!artDrag.current.active)return;
    event.currentTarget.scrollLeft=artDrag.current.left-(event.clientX-artDrag.current.x)*1.15;
  };
  const endArtDrag=(event:PointerEvent<HTMLDivElement>)=>{
    if(!artDrag.current.active)return;
    artDrag.current.active=false;
    delete event.currentTarget.dataset.dragging;
    pauseArt(650);
    if(event.currentTarget.hasPointerCapture(event.pointerId))event.currentTarget.releasePointerCapture(event.pointerId);
  };
  const openArt=(index:number)=>(event:MouseEvent<HTMLButtonElement>)=>{
    lastTrigger.current=event.currentTarget;
    setSelectedArt(index);
  };

  const openGameAt=useCallback((index:number,trigger:HTMLButtonElement)=>{
    gameTrigger.current=trigger;
    setSelectedGame(index);
  },[]);

  const art=selectedArt===null?null:artworks[selectedArt];
  const game=selectedGame===null?null:games[selectedGame];

  return <>
  {view==="classic"&&<ClassicView experience={experience} games={games} skills={skills}/>}
  <ViewSwitch view={view} onChange={setView}/>
  {view==="creative"&&<Pet/>}
  <main className={styles.page} ref={page} hidden={view==="classic"}>
    <div className={styles.progress} style={{transform:`scaleX(${scroll})`}} aria-hidden="true"/>
    <div className={styles.grid} aria-hidden="true"/>
    <div className={styles.glow} aria-hidden="true"/>

    <nav className={styles.nav}>
      <a className={styles.logo} href="#top">RJM <i>///</i></a>
      <div className={styles.navLinks}>{sections.map(([id,label])=>
        <a key={id} className={activeSection===id?styles.activeNav:undefined} aria-current={activeSection===id?"true":undefined} href={`#${id}`}>{label}</a>
      )}</div>
      <a className={styles.navCta} href="mailto:ruijiameng123@gmail.com"><i/> LET’S TALK <ChevronRight size={14}/></a>
      <button className={styles.menuButton} onClick={()=>setMenuOpen(open=>!open)} aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen?"Close menu":"Open menu"}>
        <span/><span/><span/>
      </button>
    </nav>
    {menuOpen&&<div className={styles.mobileMenu} id="mobile-menu">
      {sections.map(([id,label])=><a key={id} href={`#${id}`} onClick={()=>setMenuOpen(false)}>{label}</a>)}
      <a href="mailto:ruijiameng123@gmail.com" onClick={()=>setMenuOpen(false)}>GET IN TOUCH</a>
    </div>}

    <section className={styles.hero} id="top">
      <div className={styles.status}><span>ENGINEERING × IMAGINATION</span><span>MONTRÉAL, CANADA</span><span>PORTFOLIO / 2026</span></div>
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow}><Terminal size={15}/><span>SOFTWARE ENGINEER</span><i/><span>DATA PLATFORM ENGINEER</span></p>
        <h1 className={styles.nameLockup} aria-label="Rui-Jia Meng"><span>Rui-Jia</span><span>Meng</span><i aria-hidden="true">///</i></h1>
        <nav className={styles.actions} aria-label="Quick links">
          <a href="#experience"><small>01</small><span>Experience</span><ArrowDownRight size={18}/></a>
          <a href="/Rui-Jia_Meng_Resume.pdf" target="_blank" rel="noreferrer"><small>02</small><span>Résumé</span><ArrowUpRight size={18}/></a>
          <a href="https://www.linkedin.com/in/rui-jia-meng-347088239/" target="_blank" rel="noreferrer"><small>03</small><span>LinkedIn</span><ArrowUpRight size={18}/></a>
        </nav>
      </div>
      <span className={styles.heroGhost} aria-hidden="true">RUI—JIA</span>
    </section>

    <div className={styles.marquee} aria-hidden="true"><div>{[0,1,2,3,4,5,6,7].map(cycle=>marqueeItems.map(item=><span key={`${cycle}-${item}`}>{item}<b>✦</b></span>))}</div></div>

    <section className={styles.intro} id="intro">
      <div className={styles.introVisual}><PhotoDeck/></div>
      <div className={styles.introCopy}>
        <p>01 // INTRODUCTION</p>
        <h2>Hi, I’m Rui-Jia.</h2>
        <strong>I build internal tools, AI workflows, and data platforms—and I draw, experiment, and make games on the side.</strong>
        <p>I’m a Montréal-based software engineer with a data platform background. I connect APIs, databases, spreadsheets, and business systems into reliable workflows, then build the applications and AI features that put that data to work.</p>
        <p>Before that: embedded-device testing at Boston Scientific and full-stack work across a few teams. Outside work, the same curiosity goes into graphite portraits, small games, and whatever I’m learning next.</p>
        <div className={styles.introFacts}>
          <span><b>BASED</b>Montréal, CA</span>
          <span><b>LANGUAGES</b>EN · FR · 中文</span>
          <span><b>FOCUS</b>Software · Data · AI</span>
        </div>
        <a href="mailto:ruijiameng123@gmail.com">START A CONVERSATION <ArrowUpRight size={16}/></a>
      </div>
    </section>

    <section className={styles.art} id="art">
      <header className={styles.artHead}>
        <div><p>02 // ART ARCHIVE</p><h2>Selected <span>art.</span></h2></div>
        <div>
          <p>Sketches, studies, and mixed-media experiments made by hand. Drag the rail or tap a piece to enlarge it.</p>
          <a href="https://ruijiameng123.wixsite.com/website" target="_blank" rel="noreferrer">VIEW FULL ART ARCHIVE <ArrowUpRight size={16}/></a>
        </div>
      </header>
      <div ref={artRail} className={styles.artWall} role="region" aria-label="Art gallery — scroll horizontally" onWheel={wheelArt} onPointerDown={startArtDrag} onPointerMove={moveArtDrag} onPointerUp={endArtDrag} onPointerCancel={endArtDrag}>
        {[0,1].map(cycle=><div className={styles.artSequence} data-art-sequence={cycle===0?"true":undefined} aria-hidden={cycle===1} key={cycle}>
          {artworks.map((piece,index)=><button className={`${styles.artPiece} ${styles[`piece${index+1}`]}`} key={`${cycle}-${piece.src}`} tabIndex={cycle===1?-1:0} onClick={openArt(index)} aria-label={`Open ${piece.title}`}>
            <span><Image src={piece.src} alt={cycle===0?piece.title:""} fill sizes="(max-width: 700px) 180px, 360px"/></span>
            <footer><small>{String(index+1).padStart(2,"0")}</small><div><b>{piece.title}</b><em>{piece.meta}</em></div><i>↗</i></footer>
          </button>)}
        </div>)}
      </div>
    </section>

    {art&&<div className={styles.artLightbox} role="dialog" aria-modal="true" aria-label={art.title} onClick={()=>setSelectedArt(null)}>
      <button className={styles.closeArt} onClick={()=>setSelectedArt(null)} aria-label="Close artwork"><X size={20}/></button>
      <button className={`${styles.lightboxNav} ${styles.prevArt}`} onClick={event=>{event.stopPropagation();showArt(selectedArt!-1)}} aria-label="Previous artwork"><ChevronLeft size={20}/></button>
      <button className={`${styles.lightboxNav} ${styles.nextArt}`} onClick={event=>{event.stopPropagation();showArt(selectedArt!+1)}} aria-label="Next artwork"><ChevronRight size={20}/></button>
      <div className={styles.lightboxImage} onClick={event=>event.stopPropagation()}>
        <Image key={art.src} src={art.src} alt={art.title} fill sizes="(max-width: 600px) 96vw, 88vw" quality={82}/>
      </div>
      <footer onClick={event=>event.stopPropagation()}>
        <span>{String(selectedArt!+1).padStart(2,"0")} / {String(artworks.length).padStart(2,"0")}</span>
        <div><b>{art.title}</b><small>{art.meta}</small></div>
        <span className={styles.lightboxHint}>← → TO BROWSE · ESC TO CLOSE</span>
      </footer>
    </div>}

    {selectedShot!==null&&<div className={styles.artLightbox} role="dialog" aria-modal="true" aria-label={allShots[selectedShot].caption} onClick={()=>setSelectedShot(null)}>
      <button className={styles.closeArt} onClick={()=>setSelectedShot(null)} aria-label="Close screenshot"><X size={20}/></button>
      <button className={`${styles.lightboxNav} ${styles.prevArt}`} onClick={e=>{e.stopPropagation();setSelectedShot(i=>((i??0)-1+allShots.length)%allShots.length)}} aria-label="Previous screenshot"><ChevronLeft size={20}/></button>
      <button className={`${styles.lightboxNav} ${styles.nextArt}`} onClick={e=>{e.stopPropagation();setSelectedShot(i=>((i??0)+1)%allShots.length)}} aria-label="Next screenshot"><ChevronRight size={20}/></button>
      <div className={styles.lightboxImage} onClick={e=>e.stopPropagation()}>
        <Image key={allShots[selectedShot].src} src={allShots[selectedShot].src} alt={allShots[selectedShot].caption} fill sizes="90vw" quality={82}/>
      </div>
      <footer onClick={e=>e.stopPropagation()}>
        <span>{String(selectedShot+1).padStart(2,"0")} / {String(allShots.length).padStart(2,"0")}</span>
        <div><b>{allShots[selectedShot].game}</b><small>{allShots[selectedShot].caption}</small></div>
      </footer>
    </div>}

    <LabSection onOpenGame={openGameAt}/>

    {game&&<div className={styles.gamePanel} role="dialog" aria-modal="true" aria-label={game.title} onClick={()=>setSelectedGame(null)}>
      <article onClick={event=>event.stopPropagation()}>
        <button className={styles.closeArt} onClick={()=>setSelectedGame(null)} aria-label="Close project"><X size={20}/></button>
        <div className={styles.panelCover}><Image key={game.cover} src={game.cover} alt={`${game.title} cover art`} fill sizes="(max-width: 900px) 94vw, 620px"/></div>
        <div className={styles.panelBody}>
          <div className={styles.gameTag}><Gamepad2 size={16}/> {game.id} // {game.meta}</div>
          <h3>{game.title}</h3>
          <p className={styles.tagline}>{game.tagline}</p>
          <p>{game.body}</p>
          <ul>{game.points.map(point=><li key={point}>{point}</li>)}</ul>
          <div className={styles.gameStack}>{game.stack.map(tech=><span key={tech}>{tech}</span>)}</div>
          {game.shots.length>0&&<div className={styles.gameShots}>
            {game.shots.map(shot=><button key={shot.src} onClick={()=>setSelectedShot(allShots.findIndex(s=>s.src===shot.src))} aria-label={`Enlarge screenshot: ${shot.caption}`}>
              <Image src={shot.src} alt={shot.caption} fill sizes="120px"/>
            </button>)}
          </div>}
          <div className={styles.panelNav}>
            <button onClick={()=>setSelectedGame(i=>((i??0)-1+games.length)%games.length)}><ChevronLeft size={16}/> PREV</button>
            <span>{String(selectedGame!+1).padStart(2,"0")} / {String(games.length).padStart(2,"0")}</span>
            <button onClick={()=>setSelectedGame(i=>((i??0)+1)%games.length)}>NEXT <ChevronRight size={16}/></button>
          </div>
        </div>
      </article>
    </div>}

    <ExperienceSection/>

    <section className={styles.education} id="education">
      <header>
        <div><p>05 // EDUCATION</p><h2>Education.</h2></div>
        <p>Software engineering at McGill — the foundation behind the data work.</p>
      </header>
      <div className={styles.eduGrid}>
        <article className={styles.degree}>
          <div className={styles.degreeTop}><time>MAY 2026</time><i>DEGREE</i></div>
          <h3>McGill University</h3>
          <p>Software Engineering</p>
          <ul><li>Montréal, QC</li></ul>
        </article>
        <div className={styles.skills}>
          <p>TECHNICAL FOUNDATION</p>
          {skills.map(([label,items])=><div key={label}><b>{label}</b><span>{items}</span></div>)}
        </div>
      </div>
    </section>

    <footer className={styles.footer} id="contact">
      <div className={styles.footerMain}>
        <div className={styles.footerHead}>
          <div>
            <p>OPEN_CHANNEL // LET’S_BUILD</p>
            <h2>Have a hard problem?<br/><span>Send the signal.</span></h2>
          </div>
          <dl className={styles.footerStatus}>
            <div><dt>STATUS</dt><dd className={styles.live}><i/>Open to work</dd></div>
            <div><dt>BASED</dt><dd>Montréal, QC</dd></div>
            <div><dt>LOCAL TIME</dt><dd><time suppressHydrationWarning>{localTime ?? "--:--"}</time></dd></div>
            <div><dt>LANGUAGES</dt><dd>EN · FR · 中文</dd></div>
          </dl>
        </div>
        <a href="mailto:ruijiameng123@gmail.com">ruijiameng123@gmail.com <ArrowUpRight/></a>
      </div>
      <div className={styles.footerBottom}>
        <span>© 2026 RUI-JIA MENG</span>
        <div>
          <a href="https://www.linkedin.com/in/rui-jia-meng-347088239/" target="_blank" rel="noreferrer"><Link size={15}/> LINKEDIN</a>
          <a href="mailto:ruijiameng123@gmail.com"><Mail size={15}/> EMAIL</a>
          <a href="#top"><Sparkles size={15}/> TOP</a>
        </div>
      </div>
    </footer>
  </main>
  </>
}
