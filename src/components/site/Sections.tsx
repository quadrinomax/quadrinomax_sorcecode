import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight, ArrowUpRight, Cloud, Cpu, Network, Radar, ShieldCheck, Code2,
  Lock, Fingerprint, Database, ChevronDown, Menu, X, Github, Linkedin, Twitter,
} from "lucide-react";

/* ---------- helpers ---------- */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function SectionHead({ eyebrow, title, sub, center }: { eyebrow: string; title: ReactNode; sub?: string; center?: boolean }) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-semibold md:text-5xl">{title}</h2>
      {sub && <p className="mt-5 text-lg text-muted-foreground">{sub}</p>}
    </Reveal>
  );
}

const wrap = "mx-auto w-full max-w-7xl px-6";

/* ---------- Nav ---------- */
const solutions = ["Managed Security", "Cloud Security", "Endpoint Security", "Network Security", "Application Security", "Security Operations"];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-border bg-background/75 backdrop-blur-xl" : "border-b border-transparent"}`}>
      <div className={`${wrap} flex h-16 items-center justify-between`}>
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-semibold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-accent shadow-glow"><ShieldCheck className="h-4 w-4 text-primary-foreground" /></span>
          Aegion
        </a>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground lg:flex">
          <div className="group relative">
            <button className="flex items-center gap-1 transition-colors hover:text-foreground">Solutions <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" /></button>
            <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
              <div className="panel w-64 p-2">
                {solutions.map((s) => <a key={s} href="#solutions" className="block rounded-md px-3 py-2 hover:bg-accent hover:text-foreground">{s}</a>)}
              </div>
            </div>
          </div>
          {[["Industries", "#industries"], ["Platform", "#platform"], ["Company", "#about"], ["Resources", "#insights"]].map(([l, h]) => (
            <a key={l} href={h} className="transition-colors hover:text-foreground">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href="#contact" className="hidden rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:shadow-glow sm:inline-flex">Contact Us</a>
          <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <div className="border-t border-border bg-background/95 px-6 py-4 backdrop-blur-xl lg:hidden">
          {["Solutions", "Industries", "Platform", "Company", "Resources", "Contact"].map((l) => (
            <a key={l} onClick={() => setOpen(false)} href={`#${l === "Company" ? "about" : l === "Resources" ? "insights" : l.toLowerCase()}`} className="block py-2 text-muted-foreground">{l}</a>
          ))}
        </div>
      )}
    </header>
  );
}

/* ---------- Hero ---------- */
function NetworkField() {
  const nodes: [number, number][] = [[80,120],[220,60],[340,180],[480,90],[620,210],[760,110],[880,240],[160,300],[420,320],[700,340],[560,40],[300,420],[820,420]];
  const links: [number, number][] = [[0,1],[1,3],[3,10],[3,2],[2,8],[0,7],[7,8],[8,4],[4,5],[5,6],[4,9],[9,6],[8,11],[9,12],[2,4]];
  return (
    <svg viewBox="0 0 960 480" className="absolute inset-0 h-full w-full opacity-60" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {links.map(([a, b], i) => (
        <g key={i}>
          <line x1={nodes[a]![0]} y1={nodes[a]![1]} x2={nodes[b]![0]} y2={nodes[b]![1]} stroke="var(--border)" strokeWidth="1" />
          {i % 3 === 0 && <line x1={nodes[a]![0]} y1={nodes[a]![1]} x2={nodes[b]![0]} y2={nodes[b]![1]} stroke="var(--cyan)" strokeWidth="1.2" className="animate-dash" style={{ animationDuration: `${3 + (i % 4)}s` }} />}
        </g>
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 3.5 : 2} fill={i % 4 === 0 ? "var(--cyan)" : "var(--primary)"} className={i % 4 === 0 ? "animate-pulse-dot" : ""} style={{ transformOrigin: `${x}px ${y}px`, animationDelay: `${i * 0.3}s` }} />
      ))}
    </svg>
  );
}

function ThreatCard() {
  const rows = [
    { t: "Credential stuffing blocked", s: "success", time: "00:02" },
    { t: "Anomalous login · flagged", s: "warning", time: "00:14" },
    { t: "Malware signature quarantined", s: "success", time: "00:31" },
    { t: "Lateral movement contained", s: "destructive", time: "01:07" },
  ];
  const tone: Record<string, string> = { success: "bg-success", warning: "bg-warning", destructive: "bg-destructive" };
  return (
    <div className="panel relative w-full max-w-md overflow-hidden p-6 shadow-glow animate-float-slow">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-cyan/10 to-transparent animate-scan" />
      <div className="flex items-center justify-between">
        <p className="eyebrow">Cyber Threat Intelligence</p>
        <span className="flex items-center gap-2 font-mono text-xs text-success"><span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse-dot" />LIVE</span>
      </div>
      <div className="mt-6 flex items-end gap-3">
        <span className="font-display text-5xl font-semibold">1,284</span>
        <span className="pb-2 text-sm text-muted-foreground">threats analyzed today</span>
      </div>
      <div className="mt-5 flex h-12 items-end gap-1">
        {[30,45,28,60,42,70,55,38,64,80,52,46,72,58,40,66,48,74,62,50].map((h, i) => (
          <div key={i} className="flex-1 rounded-sm bg-gradient-accent opacity-70" style={{ height: `${h}%` }} />
        ))}
      </div>
      <ul className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
        {rows.map((r) => (
          <li key={r.t} className="flex items-center gap-3">
            <span className={`h-2 w-2 rounded-full ${tone[r.s]}`} />
            <span className="flex-1 text-muted-foreground">{r.t}</span>
            <span className="font-mono text-xs text-muted-foreground">{r.time}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 font-mono text-[10px] text-muted-foreground/70">ILLUSTRATIVE INTERFACE</p>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="absolute inset-0 grid-bg" />
      <NetworkField />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
      <div className={`${wrap} relative grid items-center gap-16 lg:grid-cols-[1.2fr_1fr]`}>
        <div>
          <p className="eyebrow animate-reveal">Cybersecurity / AI-driven security</p>
          <h1 className="mt-6 text-5xl font-semibold leading-[1.02] animate-reveal md:text-7xl" style={{ animationDelay: "120ms" }}>
            Defend What Matters.<br /><span className="text-gradient">Secure What Comes Next.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground animate-reveal" style={{ animationDelay: "240ms" }}>
            Advanced cybersecurity solutions designed to protect infrastructure, identities, applications and data.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 animate-reveal" style={{ animationDelay: "360ms" }}>
            <a href="#solutions" className="group inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-all hover:shadow-glow">
              Explore Solutions <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-lg border border-border bg-card/50 px-6 py-3 font-medium transition-colors hover:border-primary">
              Talk to an Expert
            </a>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end animate-reveal" style={{ animationDelay: "500ms" }}><ThreatCard /></div>
      </div>
    </section>
  );
}

/* ---------- Trust ---------- */
export function Trust() {
  return (
    <section className="border-y border-border bg-surface/60 py-12">
      <div className={`${wrap} flex flex-col items-center gap-8 md:flex-row md:justify-between`}>
        <p className="eyebrow shrink-0 text-muted-foreground">Integrates with your stack</p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 font-display text-xl font-semibold text-muted-foreground/70">
          {["AWS", "Microsoft Azure", "Google Cloud", "CrowdStrike", "Cloudflare", "Okta"].map((p) => (
            <span key={p} className="transition-colors hover:text-foreground">{p}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Threat landscape ---------- */
export function Landscape() {
  const threats = [
    { n: "01", t: "Ransomware Attacks", d: "Encryption-based extortion targeting operations and backups.", i: Lock },
    { n: "02", t: "Identity Threats", d: "Phishing, credential theft and privilege abuse.", i: Fingerprint },
    { n: "03", t: "Cloud Breaches", d: "Misconfigurations and exposed workloads across providers.", i: Cloud },
    { n: "04", t: "Data Exfiltration", d: "Silent theft of sensitive and regulated information.", i: Database },
  ];
  const steps = ["Detect", "Analyze", "Respond", "Recover"];
  return (
    <section className="py-28">
      <div className={wrap}>
        <SectionHead eyebrow="The threat landscape" title="Modern organizations face increasingly complex digital threats." />
        <div className="mt-16 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4">
          {threats.map((x, i) => (
            <Reveal key={x.n} delay={i * 100} className="bg-background p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-muted-foreground">{x.n}</span>
                <x.i className="h-5 w-5 text-destructive/80" />
              </div>
              <h3 className="mt-10 text-xl font-semibold">{x.t}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{x.d}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-24 text-center">
          <p className="eyebrow">We help you stay ahead</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:gap-6">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center gap-3 md:gap-6">
                <span className="rounded-full border border-primary/40 bg-primary/10 px-6 py-3 font-display text-lg font-semibold md:text-2xl">{s}</span>
                {i < steps.length - 1 && <ArrowRight className="h-5 w-5 text-cyan" />}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Solutions ---------- */
const sols = [
  { t: "Cloud Security", d: "Secure your cloud infrastructure against evolving threats.", tags: "AWS · Azure · GCP", i: Cloud },
  { t: "Endpoint Security", d: "Protect devices and workloads with behavioral detection.", tags: "EDR · XDR · MDM", i: Cpu },
  { t: "Network Security", d: "Detect and prevent intrusions across every segment.", tags: "NDR · ZTNA · Firewall", i: Network },
  { t: "Application Security", d: "Find and fix vulnerabilities before attackers do.", tags: "SAST · DAST · API", i: Code2 },
  { t: "Managed Security", d: "An extension of your team, from strategy to operations.", tags: "MSSP · vCISO · GRC", i: ShieldCheck },
  { t: "Security Operations", d: "24/7 monitoring, threat hunting and incident response.", tags: "SOC · SIEM · SOAR", i: Radar },
];
export function Solutions() {
  return (
    <section id="solutions" className="bg-surface/50 py-28">
      <div className={wrap}>
        <SectionHead eyebrow="Our solutions" title="End-to-end protection, engineered for scale." sub="Six disciplines, one coordinated defense — designed around how modern infrastructure actually works." />
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sols.map((s, i) => (
            <Reveal key={s.t} delay={i * 80}>
              <a href="#contact" className="group relative block h-full overflow-hidden rounded-xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-glow">
                <div className="pointer-events-none absolute inset-0 grid-bg opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-sm text-muted-foreground">0{i + 1}</span>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan" />
                  </div>
                  <s.i className="mt-10 h-8 w-8 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:text-cyan" />
                  <h3 className="mt-5 text-xl font-semibold uppercase tracking-wide">{s.t}</h3>
                  <p className="mt-3 text-muted-foreground">{s.d}</p>
                  <p className="mt-8 font-mono text-xs text-muted-foreground/80">{s.tags}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Architecture ---------- */
export function Architecture() {
  const Node = ({ x, y, label, hl }: { x: number; y: number; label: string; hl?: boolean }) => (
    <g>
      <rect x={x - 80} y={y - 22} width="160" height="44" rx="10" fill="var(--card)" stroke={hl ? "var(--primary)" : "var(--border)"} />
      <text x={x} y={y + 5} textAnchor="middle" fill="var(--foreground)" fontFamily="JetBrains Mono, monospace" fontSize="13" letterSpacing="2">{label}</text>
    </g>
  );
  const paths = ["M400 62 V128", "M400 172 V210 H160 V258", "M400 172 V258", "M400 172 V210 H640 V258", "M160 302 V350 H400 V388", "M400 302 V388", "M640 302 V350 H400 V388", "M400 432 V488"];
  return (
    <section id="platform" className="py-28">
      <div className={wrap}>
        <SectionHead center eyebrow="Security architecture" title={<>Every layer, <span className="text-gradient">connected.</span></>} sub="Traffic is inspected at the edge, correlated across endpoints, cloud and network, and resolved by our SOC in real time." />
        <Reveal className="mt-16">
          <div className="panel relative mx-auto max-w-4xl overflow-hidden p-6 md:p-10">
            <div className="absolute inset-0 grid-bg opacity-60" />
            <svg viewBox="0 0 800 540" className="relative w-full">
              {paths.map((d, i) => (
                <g key={i}>
                  <path d={d} fill="none" stroke="var(--border)" strokeWidth="1.5" />
                  <path d={d} fill="none" stroke="var(--cyan)" strokeWidth="2" className="animate-dash" style={{ animationDelay: `${i * 0.2}s` }} />
                </g>
              ))}
              <Node x={400} y={40} label="INTERNET" />
              <Node x={400} y={150} label="FIREWALL" hl />
              <Node x={160} y={280} label="ENDPOINT" />
              <Node x={400} y={280} label="CLOUD" />
              <Node x={640} y={280} label="NETWORK" />
              <Node x={400} y={410} label="SOC / SIEM" hl />
              <g>
                <rect x={300} y={488} width="200" height="44" rx="10" fill="color-mix(in oklab, var(--primary) 20%, var(--card))" stroke="var(--cyan)" />
                <text x={400} y={515} textAnchor="middle" fill="var(--foreground)" fontFamily="JetBrains Mono, monospace" fontSize="13" letterSpacing="2">THREAT RESPONSE</text>
              </g>
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- SOC Dashboard ---------- */
export function Dashboard() {
  return (
    <section className="bg-surface/50 py-28">
      <div className={`${wrap} grid items-center gap-16 lg:grid-cols-[1fr_1.3fr]`}>
        <SectionHead eyebrow="Security operations" title="Full visibility. Zero guesswork." sub="Our analysts and detection engine work from a single source of truth — correlating millions of signals into a handful of actionable decisions." />
        <Reveal>
          <div className="panel relative overflow-hidden p-6 shadow-glow md:p-8">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-primary/10 to-transparent animate-scan" />
            <div className="flex items-center justify-between border-b border-border pb-5">
              <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground">SECURITY OPERATIONS CENTER</p>
              <span className="flex items-center gap-2 rounded-full border border-success/40 bg-success/10 px-3 py-1 font-mono text-xs text-success">
                <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse-dot" /> THREAT LEVEL · LOW
              </span>
            </div>
            <div className="grid grid-cols-3 gap-4 py-6">
              {[["Threats", "128", "text-foreground"], ["Incidents", "04", "text-warning"], ["Assets", "8,421", "text-foreground"]].map(([l, v, c]) => (
                <div key={l} className="rounded-lg border border-border bg-background/50 p-4">
                  <p className="text-xs text-muted-foreground">{l}</p>
                  <p className={`mt-2 font-display text-3xl font-semibold ${c}`}>{v}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">Threat activity · 24h</p>
            <svg viewBox="0 0 400 100" className="mt-3 h-28 w-full">
              <defs>
                <linearGradient id="ar" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="var(--primary)" stopOpacity=".4" /><stop offset="1" stopColor="var(--primary)" stopOpacity="0" /></linearGradient>
              </defs>
              <path d="M0 80 L40 72 L70 76 L100 40 L130 70 L170 66 L200 74 L230 30 L260 62 L300 58 L330 70 L370 50 L400 60 V100 H0Z" fill="url(#ar)" />
              <path d="M0 80 L40 72 L70 76 L100 40 L130 70 L170 66 L200 74 L230 30 L260 62 L300 58 L330 70 L370 50 L400 60" fill="none" stroke="var(--cyan)" strokeWidth="2" />
            </svg>
            <div className="mt-5 grid gap-2 border-t border-border pt-5 text-sm sm:grid-cols-3">
              {["Endpoint", "Network", "Cloud"].map((x) => (
                <span key={x} className="flex items-center gap-2 text-muted-foreground"><span className="h-2 w-2 rounded-full bg-success" />{x} protected</span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Industries ---------- */
const inds: [string, string][] = [
  ["Financial Services", "Protect financial infrastructure, customer identities and sensitive transaction data."],
  ["Healthcare", "Safeguard patient records, clinical systems and connected medical devices."],
  ["Technology", "Secure your SaaS platforms, code pipelines and customer data at scale."],
  ["Manufacturing", "Defend OT environments and supply chains from disruption."],
  ["Government", "Meet stringent mandates while protecting critical public services."],
  ["Education", "Secure open campus networks and student data without slowing learning."],
  ["Retail", "Protect payment systems, e-commerce and customer loyalty data."],
];
export function Industries() {
  const [a, setA] = useState(0);
  return (
    <section id="industries" className="py-28">
      <div className={wrap}>
        <SectionHead eyebrow="Industries we protect" title="Security shaped to your sector." />
        <div className="mt-12 flex gap-2 overflow-x-auto pb-2">
          {inds.map(([n], i) => (
            <button key={n} onClick={() => setA(i)} className={`shrink-0 rounded-full border px-5 py-2.5 text-sm transition-all ${a === i ? "border-primary bg-primary/15 text-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}>{n}</button>
          ))}
        </div>
        <div key={a} className="panel mt-8 grid gap-8 p-10 animate-reveal md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <span className="font-mono text-sm text-muted-foreground">0{a + 1} / 0{inds.length}</span>
            <h3 className="mt-4 text-3xl font-semibold md:text-4xl">{inds[a]![0]}</h3>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground">{inds[a]![1]}</p>
          </div>
          <a href="#contact" className="group inline-flex items-center gap-2 font-medium text-cyan">Explore {inds[a]![0].split(" ")[0]} Security <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Metrics ---------- */
function Count({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return; io.disconnect();
      const start = performance.now();
      const tick = (t: number) => { const p = Math.min(1, (t - start) / 1600); setV(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
    io.observe(el); return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{v.toFixed(decimals)}{suffix}</span>;
}
export function Metrics() {
  const m = [
    { v: 24, s: "/7", l: "Threat Monitoring" },
    { v: 15, s: " min", l: "Target Critical Response" },
    { v: 99.9, s: "%", d: 1, l: "Platform Availability SLA" },
    { v: 6, s: "", l: "Integrated Security Disciplines" },
  ];
  return (
    <section className="border-y border-border bg-surface/50 py-24">
      <div className={`${wrap} grid gap-10 md:grid-cols-4`}>
        {m.map((x, i) => (
          <Reveal key={x.l} delay={i * 100} className="border-l border-primary/40 pl-6">
            <p className="font-display text-5xl font-semibold text-gradient md:text-6xl"><Count to={x.v} suffix={x.s} decimals={x.d ?? 0} /></p>
            <p className="mt-3 text-muted-foreground">{x.l}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Ecosystem ---------- */
export function Ecosystem() {
  return (
    <section className="py-28">
      <div className={`${wrap} grid gap-16 lg:grid-cols-2`}>
        <div>
          <SectionHead eyebrow="Security ecosystem" title="Built on the platforms you trust." />
          <div className="mt-10 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border">
            {["AWS", "Microsoft", "CrowdStrike", "Cloudflare", "Cisco", "Fortinet"].map((p) => (
              <div key={p} className="grid h-24 place-items-center bg-background font-display font-semibold text-muted-foreground transition-colors hover:bg-card hover:text-foreground">{p}</div>
            ))}
          </div>
        </div>
        <div>
          <SectionHead eyebrow="Frameworks & expertise" title="Aligned to recognized standards." />
          <div className="mt-10 flex flex-wrap gap-3">
            {["ISO 27001", "SOC 2", "NIST CSF", "MITRE ATT&CK", "CISSP", "OSCP", "CompTIA Security+"].map((c) => (
              <span key={c} className="rounded-lg border border-border bg-card px-4 py-3 font-mono text-sm">{c}</span>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">Framework alignment and team credentials. Replace with your verified certifications.</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Case studies + insights ---------- */
export function CaseStudies() {
  const cs = [
    { s: "Financial Services", t: "Containing a ransomware intrusion before encryption", r: "Contained in under 1 hour" },
    { s: "Healthcare", t: "Zero-trust rollout across 40 clinical sites", r: "Unified identity layer" },
  ];
  return (
    <section className="bg-surface/50 py-28">
      <div className={wrap}>
        <SectionHead eyebrow="Case studies" title="Proof, not promises." />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {cs.map((c, i) => (
            <Reveal key={c.t} delay={i * 100}>
              <a href="#insights" className="group relative block overflow-hidden rounded-xl border border-border bg-card p-10 transition-all hover:border-primary/60">
                <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary/10 blur-3xl transition-opacity group-hover:opacity-100" />
                <p className="eyebrow">{c.s}</p>
                <h3 className="mt-6 text-2xl font-semibold">{c.t}</h3>
                <div className="mt-10 flex items-center justify-between">
                  <span className="font-mono text-sm text-success">{c.r}</span>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all group-hover:text-cyan" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Insights() {
  const it: [string, string][] = [
    ["Threat Intelligence", "Latest developments in the threat landscape"],
    ["Security Guide", "Practical security guidance for organizations"],
    ["Case Study", "How we helped secure a critical environment"],
    ["Research", "Our latest security research"],
  ];
  return (
    <section id="insights" className="py-28">
      <div className={wrap}>
        <SectionHead eyebrow="Security insights" title="Intelligence you can act on." />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {it.map(([t, d], i) => (
            <Reveal key={t} delay={i * 80}>
              <a href="#" className="group flex h-full flex-col rounded-xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/60">
                <span className="font-mono text-xs text-cyan">{t.toUpperCase()}</span>
                <p className="mt-6 flex-1 text-lg font-medium">{d}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground group-hover:text-foreground">Read more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */
export function About() {
  return (
    <section id="about" className="bg-surface/50 py-28">
      <div className={`${wrap} grid gap-16 lg:grid-cols-2`}>
        <Reveal>
          <p className="eyebrow">About us</p>
          <h2 className="mt-4 text-4xl font-semibold md:text-5xl">Security is not a feature.<br /><span className="text-gradient">It's the foundation.</span></h2>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">We help organizations build resilient digital environments through intelligence-led defense, engineering rigor and round-the-clock vigilance.</p>
          <a href="#contact" className="group mt-8 inline-flex items-center gap-2 font-medium text-cyan">Our Story <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></a>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {[["Our Mission", "Make world-class security accessible to every organization."], ["Our Expertise", "Offensive and defensive specialists across cloud, identity and OT."], ["Our Approach", "Intelligence-led, measurable, and engineered for your environment."], ["Our Team", "Analysts, engineers and researchers on watch 24/7."]].map(([t, d], i) => (
            <Reveal key={t} delay={i * 80} className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA ---------- */
export function CTA() {
  return (
    <section id="contact" className="relative overflow-hidden py-32">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl" />
      <Reveal className={`${wrap} relative text-center`}>
        <p className="eyebrow">Is your organization ready</p>
        <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold md:text-6xl">For the next threat?</h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">Identify your risks. Strengthen your defenses. Respond with confidence.</p>
        <a href="mailto:security@aegion.example" className="group mt-10 inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-4 font-medium text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5">
          Talk to a Security Expert <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </Reveal>
    </section>
  );
}

/* ---------- Footer ---------- */
export function Footer() {
  const cols: [string, string[]][] = [
    ["Solutions", ["Cloud Security", "Network Security", "Endpoint Security", "SOC"]],
    ["Company", ["About", "Leadership", "Careers", "Contact"]],
    ["Resources", ["Blog", "Research", "Case Studies", "Security Insights"]],
    ["Legal", ["Privacy", "Terms", "Security"]],
  ];
  return (
    <footer className="border-t border-border bg-surface py-16">
      <div className={`${wrap} grid gap-12 md:grid-cols-[1.5fr_repeat(4,1fr)]`}>
        <div>
          <div className="flex items-center gap-2 font-display text-lg font-semibold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-accent"><ShieldCheck className="h-4 w-4 text-primary-foreground" /></span>Aegion
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">Protecting organizations in an evolving digital world.</p>
          <div className="mt-6 flex gap-4 text-muted-foreground">
            <a href="#" aria-label="LinkedIn" className="hover:text-foreground"><Linkedin className="h-5 w-5" /></a>
            <a href="#" aria-label="X" className="hover:text-foreground"><Twitter className="h-5 w-5" /></a>
            <a href="#" aria-label="GitHub" className="hover:text-foreground"><Github className="h-5 w-5" /></a>
          </div>
        </div>
        {cols.map(([h, ls]) => (
          <div key={h}>
            <p className="text-sm font-semibold">{h}</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {ls.map((l) => <li key={l}><a href="#" className="hover:text-foreground">{l}</a></li>)}
            </ul>
          </div>
        ))}
      </div>
      <div className={`${wrap} mt-12 border-t border-border pt-8 text-sm text-muted-foreground`}>© 2026 Aegion. All rights reserved.</div>
    </footer>
  );
}
