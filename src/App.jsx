import { useEffect, useState } from "react";
import { NeuralBg } from "./Extras.jsx";

// ---- Edit your content here ----
const ME = {
  name: "Divyana Garg",
  github: "https://github.com/DivyanaGarg",
  linkedin: "https://www.linkedin.com/in/divyana-garg",
  email: "", // add later
};
const SKILLS = [ // level out of 5, keep these honest and raise them as you learn
  ["Machine learning", 1], ["Python", 2], ["Data structures & algorithms", 3],
  ["C", 3], ["HTML / CSS", 3], ["Quant finance", 1],
];
const EXPLORING = ["neural networks", "supervised learning", "time-series", "algo trading"];
// link is optional: leave "" for private repos. Add lang / stars whenever you like.
const PROJECTS = [
  { name: "leetcode-solutions", desc: "LeetCode solutions and problem-solving notes.", link: "", lang: "", stars: "" },
  { name: "Snippetry", desc: "Code snippets project.", link: "", lang: "", stars: "" },
  { name: "EduOrbit-Project", desc: "Education-focused team project.", link: "", lang: "", stars: "" },
  { name: "next-quest", desc: "The next one is an AI/ML project. Loading…", locked: true },
];
const JOURNEY = [
  ["Jul 2025", "Starts B.Tech CSE at Chitkara University (CGPA 9.81)"],
  ["Feb 2026", "Promotions Head, ISTE Student Chapter"],
  ["Apr 2026", "Content Head, Code2Chill"],
  ["Jul 2026", "Core Lead, Code2Chill"],
  ["Now", "Building first AI/ML projects, learning in public"],
];
const TERMINAL = ["$ whoami", "divyana_garg: aspiring AI/ML engineer", "$ cat focus.txt", "machine learning · algorithms · quant finance", "$ git status", "building first projects, learning in public"];
const OFFDUTY = ["=^.^= cats", "✦ skygazing", "♪ music", "♟ chess"];
const THOUGHTS = ["evaluating: neural nets", "evaluating: algorithms", "evaluating: markets", "best move: ship a project"];
// --------------------------------

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function Boot({ done }) {
  const lines = ["> mounting board 8x8...", "> loading model: curiosity.v1", "> player: divyana_garg", "> ready."];
  const [n, setN] = useState(0);
  useEffect(() => {
    if (n < lines.length) { const t = setTimeout(() => setN(n + 1), 450); return () => clearTimeout(t); }
    const t = setTimeout(done, 500); return () => clearTimeout(t);
  }, [n]);
  return (
    <div className="boot" onClick={done}>
      <div className="px">♞ PIXEL GAMBIT</div>
      {lines.slice(0, n).map((l) => <p key={l}>{l}</p>)}
      <small>(click to skip)</small>
    </div>
  );
}

function CatWalk() { // a tiny pixel cat strolls along the bottom of the page
  return (
    <svg className="catwalk" viewBox="0 0 16 10" shapeRendering="crispEdges" aria-hidden="true">
      <g fill="#f59e0b"><rect x="3" y="3" width="9" height="4" /><rect x="10" y="1" width="4" height="4" /><rect x="10" y="0" width="1" height="1" /><rect x="13" y="0" width="1" height="1" /><rect x="0" y="1" width="1" height="2" /><rect x="1" y="2" width="2" height="1" /></g>
      <g fill="#b45309" className="legs"><rect x="4" y="7" width="2" height="2" /><rect x="9" y="7" width="2" height="2" /></g>
      <rect x="12" y="2" width="1" height="1" fill="#0a0e1a" />
    </svg>
  );
}

function Typed({ lines }) {
  const total = lines.join("").length;
  const [n, setN] = useState(reduced() ? total : 0);
  useEffect(() => { if (n >= total) return; const t = setTimeout(() => setN(n + 1), 28); return () => clearTimeout(t); }, [n]);
  let left = n;
  return lines.map((l, i) => { const s = l.slice(0, Math.max(0, left)); left -= l.length; return <p key={i} className={l[0] === "$" ? "cmd" : "out"}>{s}</p>; });
}

function Scene() { // relaxed pixel room: night window, scrolling code, sleeping cat, steaming mug
  const W = [22, 14, 30, 18, 26, 10], cols = ["#2dd4bf", "#a78bfa", "#fbbf24"];
  const stars = [[16, 16], [24, 34], [38, 20], [52, 38], [18, 40], [40, 40]];
  return (
    <svg className="scene" viewBox="0 0 160 90" shapeRendering="crispEdges" role="img" aria-label="Pixel room at night: a cat sleeps beside a monitor scrolling code">
      <rect width="160" height="90" fill="#0f1630" /><rect y="66" width="160" height="24" fill="#0a0f22" />
      <rect x="8" y="8" width="52" height="42" fill="#2a355c" /><rect x="11" y="11" width="46" height="36" fill="#070b1d" />
      <rect x="33" y="11" width="2" height="36" fill="#2a355c" /><rect x="11" y="28" width="46" height="2" fill="#2a355c" />
      <rect x="44" y="15" width="6" height="6" fill="#fde68a" /><rect x="46" y="15" width="4" height="4" fill="#070b1d" />
      <polyline points="17,17 39,21 53,39 41,41" fill="none" stroke="#3a466f" strokeWidth="0.8" /><polyline points="17,17 25,35 19,41" fill="none" stroke="#3a466f" strokeWidth="0.8" />
      <rect className="shoot" x="50" y="14" width="5" height="1" fill="#fff" />
      {stars.map(([x, y], i) => <rect key={i} className="star" style={{ animationDelay: i * 0.5 + "s" }} x={x} y={y} width="2" height="2" fill="#e6ebf5" />)}
      <rect y="62" width="160" height="4" fill="#7c4a2d" /><rect x="6" y="66" width="4" height="24" fill="#5b3420" /><rect x="150" y="66" width="4" height="24" fill="#5b3420" />
      <rect x="70" y="22" width="52" height="34" fill="#2a355c" /><rect x="73" y="25" width="46" height="28" fill="#0b1226" />
      <clipPath id="scr"><rect x="73" y="25" width="46" height="28" /></clipPath>
      <g clipPath="url(#scr)"><g className="code">{[...W, ...W].map((w, i) => <rect key={i} x="77" y={27 + i * 6} width={w} height="3" fill={cols[i % 3]} />)}</g></g>
      <rect x="93" y="56" width="6" height="4" fill="#2a355c" /><rect x="86" y="60" width="20" height="2" fill="#2a355c" />
      <rect x="20" y="54" width="26" height="8" fill="#f59e0b" /><rect x="20" y="50" width="10" height="8" fill="#f59e0b" />
      <rect x="20" y="48" width="3" height="3" fill="#f59e0b" /><rect x="27" y="48" width="3" height="3" fill="#f59e0b" /><rect x="46" y="58" width="6" height="3" fill="#f59e0b" />
      <rect x="22" y="54" width="3" height="1" fill="#0a0f22" /><rect x="27" y="54" width="3" height="1" fill="#0a0f22" />
      <rect x="20" y="49" width="10" height="1" fill="#a78bfa" /><rect x="18" y="52" width="2" height="4" fill="#a78bfa" /><rect x="30" y="52" width="2" height="4" fill="#a78bfa" />
      <text className="z" x="34" y="48" fontSize="6" fill="#98a3bd">z</text>
      <text className="z" x="38" y="44" fontSize="5" fill="#98a3bd" style={{ animationDelay: "1.6s" }}>z</text>
      <rect x="125" y="54" width="3" height="3" fill="#e6ebf5" /><rect x="124" y="57" width="5" height="1" fill="#e6ebf5" /><rect x="125" y="58" width="3" height="2" fill="#e6ebf5" /><rect x="123" y="60" width="6" height="2" fill="#e6ebf5" />
      <text className="z" x="100" y="20" fontSize="7" fill="#a78bfa">♪</text><text className="z" x="112" y="20" fontSize="7" fill="#2dd4bf" style={{ animationDelay: "1.5s" }}>♫</text>
      <rect x="130" y="54" width="8" height="8" fill="#a78bfa" /><rect x="138" y="56" width="2" height="4" fill="#a78bfa" />
      <rect className="steam" x="132" y="48" width="2" height="4" fill="#98a3bd" /><rect className="steam" style={{ animationDelay: "1.2s" }} x="135" y="48" width="2" height="4" fill="#98a3bd" />
      <rect x="142" y="54" width="10" height="8" fill="#b45309" /><rect x="146" y="38" width="2" height="16" fill="#22c55e" />
      <rect x="141" y="44" width="5" height="3" fill="#22c55e" /><rect x="148" y="46" width="6" height="3" fill="#22c55e" />
    </svg>
  );
}

function PixelIcon({ name }) { // deterministic pixel avatar from the project name
  let s = [...name].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32;
  const col = ["#2dd4bf", "#a78bfa", "#fbbf24"][Math.floor(rnd() * 3)], cells = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 4; c++) if (rnd() > 0.5) cells.push([c, r], [7 - c, r]);
  return <svg className="picon" viewBox="0 0 8 8" shapeRendering="crispEdges" aria-hidden="true">{cells.map(([x, y]) => <rect key={x + "-" + y} x={x} y={y} width="1" height="1" fill={col} />)}</svg>;
}

function Project({ p }) {
  const body = (
    <>
      <PixelIcon name={p.name} />
      <div><h3>{p.name}</h3><p>{p.desc}</p>
        {(p.stars || p.lang) && <div className="meta">{p.stars && <span>★ {p.stars}</span>}{p.lang && <span>{p.lang}</span>}</div>}
      </div>
    </>
  );
  const cls = "pcard" + (p.locked ? " locked" : "");
  return p.link ? <a className={cls} href={p.link}>{body}</a> : <div className={cls}>{body}</div>;
}

function Section({ id, piece, title, children }) {
  return <section id={id} className="sec"><h2 className="px"><span className="piece">{piece}</span> {title}</h2>{children}</section>;
}

export default function App() {
  const [booted, setBooted] = useState(false);
  const [i, setI] = useState(0);
  const [active, setActive] = useState("");
  useEffect(() => { // highlight the nav piece of the section in view
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("section.sec").forEach((s) => io.observe(s));
    const top = () => scrollY < 200 && setActive(""); addEventListener("scroll", top);
    return () => { io.disconnect(); removeEventListener("scroll", top); };
  }, [booted]);
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % THOUGHTS.length), 2400); return () => clearInterval(t); }, []);
  return (
    <>
      {!booted && <Boot done={() => setBooted(true)} />}
      <NeuralBg />
      <CatWalk />
      <nav aria-label="Sections">
        {[["about", "♟"], ["skills", "♞"], ["projects", "♜"], ["journey", "♝"], ["contact", "♛"]].map(([id, p]) => (
          <a key={id} href={"#" + id} aria-label={id} className={active === id ? "active" : ""} aria-current={active === id ? "true" : undefined}>{p}<span className="nl">{id}</span></a>
        ))}
      </nav>

      <header className="hero board">
        <div className="term">
          <div className="tbar"><i /><i /><i /><span>divyana@pixel-gambit: ~</span></div>
          <h1 className="px">{ME.name}</h1>
          <Typed lines={TERMINAL} />
          <Scene />
          <p className="engine">engine <b>{THOUGHTS[i]}</b><span className="cur">▌</span></p>
          <p className="engine np">♪ now playing <b>lo-fi beats to debug to</b><span className="eq"><i /><i /><i /><i /></span></p>
        </div>
      </header>

      <main>
        <Section id="about" piece="♟" title="~/about.md">
          <p>I'm a B.Tech CSE student at Chitkara University, going deep on AI and machine learning. I like clean algorithms, solid system design and data-driven problem solving, and I'm bringing all three to quantitative finance. I learn by building and shipping, and I'm looking for internships where I can do more of it with a strong team.</p>
          <p className="chips"><b>off-duty</b> {OFFDUTY.map((t) => <span key={t}>{t}</span>)}</p>
        </Section>

        <Section id="skills" piece="♞" title="~/skills.json">
          <ul className="skills">
            {SKILLS.map(([n, l]) => (
              <li key={n}><span>{n}</span><span className="bar" aria-label={`level ${l} of 5`}>{[1, 2, 3, 4, 5].map((k) => <i key={k} className={k <= l ? "on" : ""} />)}</span></li>
            ))}
          </ul>
          <p className="chips"><b>exploring</b> {EXPLORING.map((t) => <span key={t}>{t}</span>)}</p>
        </Section>

        <Section id="projects" piece="♜" title="~/projects">
          <div className="grid">{PROJECTS.map((p) => <Project key={p.name} p={p} />)}</div>
        </Section>

        <Section id="journey" piece="♝" title="~/git-log">
          <ol className="tl">{JOURNEY.map(([d, t]) => <li key={d}><b>{d}</b> {t}</li>)}</ol>
        </Section>

        <Section id="contact" piece="♛" title="~/contact.sh">
          <p>Open to AI/ML and software internships. Your move.</p>
          <p className="links">
            <a href={ME.github}>GitHub</a> <a href={ME.linkedin}>LinkedIn</a>
            {ME.email && <a href={"mailto:" + ME.email}>Email</a>}
          </p>
        </Section>
      </main>
      <footer>// built with React + Vite · fueled by cats, stars, music &amp; chess · {new Date().getFullYear()} {ME.name}</footer>
    </>
  );
}
