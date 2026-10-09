import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight, ArrowUpRight, Cloud, ShieldCheck,
  Lock, Fingerprint, Database, ChevronDown, Menu, X, Github, Linkedin, Twitter,
  Sun, Moon,
} from "lucide-react";
import { useTheme } from "@/lib/theme";
import { useContactModal } from "@/components/site/ContactModal";
import { SecurityAdvisories } from "@/components/site/SecurityAdvisories";
import { securitySolutions } from "@/lib/solutions";

/* ---------- helpers ---------- */
export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("in");
      return;
    }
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
      <h2 className="mt-4 text-3xl font-semibold sm:text-4xl md:text-5xl">{title}</h2>
      {sub && <p className="mt-5 text-base text-muted-foreground sm:text-lg">{sub}</p>}
    </Reveal>
  );
}

const wrap = "mx-auto w-full max-w-7xl px-4 sm:px-6";

/* ---------- Nav ---------- */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { openContactModal } = useContactModal();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-border bg-background/80 backdrop-blur-xl" : "border-b border-transparent"}`}>
      <div className={`${wrap} flex h-16 items-center justify-between`}>
        <a href="/#top" className="flex items-center gap-2 font-display text-lg font-semibold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-accent shadow-glow"><ShieldCheck className="h-4 w-4 text-primary-foreground" /></span>
          Aegion
        </a>
        <nav className="hidden items-center gap-5 text-sm text-muted-foreground xl:flex 2xl:gap-7">
          <div className="group relative">
            <button className="flex items-center gap-1 transition-colors hover:text-foreground">Solutions <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" /></button>
            <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition-all group-hover:visible group-hover:opacity-100">
              <div className="panel w-64 p-2">
                {securitySolutions.map((solution) => (
                  <Link key={solution.slug} to="/solutions/$slug" params={{ slug: solution.slug }} className="block rounded-md px-3 py-2 hover:bg-accent hover:text-foreground">
                    {solution.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          {[["Threat Lab", "/#simulator"], ["Industries", "/#industries"], ["Platform", "/#platform"], ["Pricing", "/#pricing"], ["Testimonials", "/#testimonials"], ["Company", "/#about"], ["Advisories", "/#insights"]].map(([l, h]) => (
            <a key={l} href={h} className="transition-colors hover:text-foreground">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          {/* Dark / Light Mode Switcher */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="grid h-11 w-11 place-items-center rounded-lg border border-border bg-card/60 text-muted-foreground transition-all hover:border-primary hover:text-foreground"
          >
            {theme === "dark" ? <Sun className="h-4 w-4 text-yellow-400" /> : <Moon className="h-4 w-4 text-primary" />}
          </button>

          <button
            onClick={() => openContactModal("General Architecture Review")}
            className="hidden rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-all hover:shadow-glow xl:inline-flex"
          >
            Contact Us
          </button>
          <button
            className="grid h-11 w-11 place-items-center rounded-lg border border-border text-foreground xl:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-navigation" className="max-h-[calc(100dvh-4rem)] space-y-1 overflow-y-auto border-t border-border bg-background/95 px-4 py-3 backdrop-blur-xl sm:px-6 xl:hidden">
          {["Solutions", "Threat Lab", "Industries", "Platform", "Pricing", "Testimonials", "Company", "Advisories"].map((l) => (
            <a
              key={l}
              onClick={() => setOpen(false)}
              href={`/#${l === "Threat Lab" ? "simulator" : l === "Company" ? "about" : l === "Advisories" ? "insights" : l.toLowerCase()}`}
              className="block min-h-11 py-3 text-muted-foreground hover:text-foreground"
            >
              {l}
            </a>
          ))}
          <button
            onClick={() => { setOpen(false); openContactModal("Mobile Menu Consultation"); }}
            className="mt-3 w-full rounded-lg bg-primary py-2 text-center text-sm font-medium text-primary-foreground"
          >
            Contact Security Expert
          </button>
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

export function Hero() {
  const { openContactModal } = useContactModal();

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-44 lg:pb-36">
      <div className="absolute inset-0 grid-bg" />
      <NetworkField />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
      <div className={`${wrap} relative text-center max-w-4xl mx-auto`}>
        <p className="eyebrow animate-reveal">Cybersecurity / AI-driven security</p>
        <h1 className="mt-6 text-[clamp(2.25rem,6vw,4.5rem)] font-semibold leading-[1.05] animate-reveal" style={{ animationDelay: "120ms" }}>
          Defend What Matters.<br /><span className="text-gradient">Secure What Comes Next.</span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-base text-muted-foreground animate-reveal sm:text-lg" style={{ animationDelay: "240ms" }}>
          Advanced cybersecurity solutions engineered to protect cloud infrastructure, identities, modern applications and enterprise data from zero-day threats.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 animate-reveal sm:mt-10 sm:flex-row sm:gap-4" style={{ animationDelay: "360ms" }}>
          <a href="#solutions" className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 font-medium text-primary-foreground transition-all hover:shadow-glow sm:px-7">
            Explore Solutions <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <button
            onClick={() => openContactModal("Cloud & AI Infrastructure Defense")}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-border bg-card/60 px-6 py-3.5 font-medium transition-colors hover:border-primary hover:text-foreground sm:px-7"
          >
            Talk to an Expert
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------- Trust ---------- */
export function Trust() {
  const { theme } = useTheme();
  const integrations = [
    { name: "AWS", src: "/logos/AWS.svg", crop: false },
    { name: "Microsoft Azure", src: "/logos/Microsoft_Azure.svg", crop: false },
    { name: "Google Cloud", src: "/logos/Google-Cloud.png", crop: true },
    {
      name: "CrowdStrike",
      src: theme === "dark" ? "/logos/crowdstrike-dark.svg" : "/logos/crowdstrike-light.svg",
      crop: true,
    },
    { name: "Cloudflare", src: "/logos/Cloudflare.svg", crop: false },
    { name: "Okta", src: "/logos/Okta.svg", crop: false },
  ] as const;

  return (
    <section className="border-y border-border bg-surface/60 py-10">
      <div className={`${wrap} flex flex-col items-center gap-6 md:flex-row md:gap-10`}>
        <p className="eyebrow shrink-0 text-center text-muted-foreground md:text-left">Integrates with your stack</p>
        <div className="grid w-full grid-cols-2 items-center gap-x-5 gap-y-6 sm:grid-cols-3 md:flex-1 md:grid-cols-6 md:gap-x-6">
          {integrations.map((integration) => (
            <div key={integration.name} className="grid h-12 min-w-0 place-items-center px-2">
              <img
                src={integration.src}
                alt={integration.name}
                className={`h-10 w-full ${integration.crop ? "object-cover" : "object-contain"}`}
              />
            </div>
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
    <section className="py-16 sm:py-20 lg:py-28">
      <div className={wrap}>
        <SectionHead eyebrow="The threat landscape" title="Modern organizations face increasingly complex digital threats." />
        <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:mt-12 sm:grid-cols-2 xl:grid-cols-4">
          {threats.map((x, i) => (
            <Reveal key={x.n} delay={i * 100} className="bg-background p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-muted-foreground">{x.n}</span>
                <x.i className="h-5 w-5 text-destructive/80" />
              </div>
              <h3 className="mt-7 text-xl font-semibold sm:mt-10">{x.t}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{x.d}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16 text-center sm:mt-20">
          <p className="eyebrow">We help you stay ahead</p>
          <ol
            aria-label="Our security process"
            className="mx-auto mt-7 grid max-w-xl grid-cols-2 gap-3 sm:mt-8 sm:gap-4 lg:flex lg:max-w-none lg:items-center lg:justify-center lg:gap-3 xl:gap-6"
          >
            {steps.map((step, i) => (
              <li key={step} className="flex min-w-0 items-center gap-3 lg:gap-3 xl:gap-6">
                <div className="flex min-h-[68px] w-full items-center justify-center gap-3 rounded-xl border border-primary/30 bg-card/60 px-3 py-3 sm:min-h-[76px] lg:min-h-0 lg:w-auto lg:rounded-full lg:border-primary/40 lg:bg-primary/10 lg:px-6 lg:py-3">
                  <span className="font-mono text-xs text-cyan lg:hidden">0{i + 1}</span>
                  <span className="font-display text-lg font-semibold sm:text-xl lg:text-2xl">{step}</span>
                </div>
                {i < steps.length - 1 && (
                  <ArrowRight aria-hidden="true" className="hidden h-5 w-5 shrink-0 text-cyan lg:block" />
                )}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Solutions ---------- */
export function Solutions() {
  return (
    <section id="solutions" className="bg-surface/50 py-16 sm:py-20 lg:py-28">
      <div className={wrap}>
        <SectionHead eyebrow="Our solutions" title="End-to-end protection, engineered for scale." sub="Six disciplines, one coordinated defense — designed around how modern infrastructure actually works." />
        <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {securitySolutions.map((s, i) => (
            <Reveal key={s.slug} delay={i * 80}>
              <Link to="/solutions/$slug" params={{ slug: s.slug }} className="group relative block h-full overflow-hidden rounded-xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-glow">
                <div className="pointer-events-none absolute inset-0 grid-bg opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-sm text-muted-foreground">0{i + 1}</span>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan" />
                  </div>
                  <s.icon className="mt-10 h-8 w-8 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:text-cyan" />
                  <h3 className="mt-5 text-xl font-semibold uppercase tracking-wide">{s.title}</h3>
                  <p className="mt-3 text-muted-foreground">{s.description}</p>
                  <p className="mt-8 font-mono text-xs text-muted-foreground/80">{s.tags}</p>
                </div>
              </Link>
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
    <section id="platform" className="py-16 sm:py-20 lg:py-28">
      <div className={wrap}>
        <SectionHead center eyebrow="Security architecture" title={<>Every layer, <span className="text-gradient">connected.</span></>} sub="Traffic is inspected at the edge, correlated across endpoints, cloud and network, and resolved by our SOC in real time." />
        <Reveal className="mt-10 sm:mt-14">
          <div className="panel relative mx-auto max-w-4xl overflow-hidden p-3 sm:p-6 md:p-10">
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
    <section className="bg-surface/50 py-16 sm:py-20 lg:py-28">
      <div className={`${wrap} grid items-center gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16`}>
        <SectionHead eyebrow="Security operations" title="Full visibility. Zero guesswork." sub="Our analysts and detection engine work from a single source of truth — correlating millions of signals into a handful of actionable decisions." />
        <Reveal>
          <div className="panel relative overflow-hidden p-4 shadow-glow sm:p-6 md:p-8">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-primary/10 to-transparent animate-scan" />
            <div className="flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground">SECURITY OPERATIONS CENTER</p>
              <span className="flex items-center gap-2 rounded-full border border-success/40 bg-success/10 px-3 py-1 font-mono text-xs text-success">
                <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse-dot" /> THREAT LEVEL · LOW
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 py-5 sm:gap-4 sm:py-6">
              {[["Threats", "128", "text-foreground"], ["Incidents", "04", "text-warning"], ["Assets", "8,421", "text-foreground"]].map(([l, v, c]) => (
                <div key={l} className="min-w-0 rounded-lg border border-border bg-background/50 p-2.5 sm:p-4">
                  <p className="text-[11px] text-muted-foreground sm:text-xs">{l}</p>
                  <p className={`mt-2 font-display text-xl font-semibold sm:text-2xl lg:text-3xl ${c}`}>{v}</p>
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
    <section id="industries" className="py-16 sm:py-20 lg:py-28">
      <div className={wrap}>
        <SectionHead eyebrow="Industries we protect" title="Security shaped to your sector." />
        <div className="mt-8 flex snap-x gap-2 overflow-x-auto pb-3 sm:mt-10">
          {inds.map(([n], i) => (
            <button key={n} onClick={() => setA(i)} className={`shrink-0 snap-start rounded-full border px-4 py-2.5 text-sm transition-all sm:px-5 ${a === i ? "border-primary bg-primary/15 text-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}>{n}</button>
          ))}
        </div>
        <div key={a} className="panel mt-6 grid gap-6 p-5 animate-reveal sm:mt-8 sm:p-8 md:grid-cols-[1fr_auto] md:items-end md:p-10">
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
    if (typeof IntersectionObserver === "undefined") { setV(to); return; }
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
    <section className="border-y border-border bg-surface/50 py-14 sm:py-20 lg:py-24">
      <div className={`${wrap} grid gap-7 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4`}>
        {m.map((x, i) => (
          <Reveal key={x.l} delay={i * 100} className="border-l border-primary/40 pl-6">
            <p className="font-display text-4xl font-semibold text-gradient sm:text-5xl md:text-6xl"><Count to={x.v} suffix={x.s} decimals={x.d ?? 0} /></p>
            <p className="mt-3 text-muted-foreground">{x.l}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Ecosystem ---------- */
export function Ecosystem() {
  const { theme } = useTheme();
  const platforms = [
    { name: "AWS", src: "/logos/AWS.svg", darkModeWhite: true },
    { name: "Microsoft", src: "/logos/Microsoft.svg", darkModeWhite: true },
    {
      name: "CrowdStrike",
      src: theme === "dark" ? "/logos/crowdstrike-dark.svg" : "/logos/crowdstrike-light.svg",
      darkModeWhite: false,
    },
    { name: "Cloudflare", src: "/logos/Cloudflare.svg", darkModeWhite: true },
    { name: "Cisco", src: "/logos/Cisco.svg", darkModeWhite: true },
    { name: "Fortinet", src: "/logos/Fortinet.svg", darkModeWhite: true },
  ] as const;

  return (
    <section className="py-16 sm:py-20 lg:py-28">
      <div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
        <div>
          <SectionHead eyebrow="Security ecosystem" title="Built on the platforms you trust." />
          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
            {platforms.map((platform) => (
              <div key={platform.name} className="grid h-24 place-items-center bg-background px-4 transition-colors hover:bg-card">
                <img
                  src={platform.src}
                  alt={platform.name}
                  className={`h-10 w-28 object-contain ${theme === "dark" && platform.darkModeWhite ? "brightness-0 invert" : ""}`}
                />
              </div>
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
    <section className="bg-surface/50 py-16 sm:py-20 lg:py-28">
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

export function Testimonials() {
  const quotes = [
    {
      quote: "Aegion gave us a single operational view across cloud, identity, and endpoint security. We cut incident response time by 58% in one quarter.",
      name: "Nadia Brooks",
      role: "CISO, Northstar Health",
      score: "4.9/5 customer rating",
    },
    {
      quote: "The team translated complex threat data into action. We deployed faster, reduced alert fatigue, and improved board-level reporting immediately.",
      name: "Daniel Kim",
      role: "VP Security, Harbor Finance",
      score: "2.4x faster detection",
    },
    {
      quote: "From architecture reviews to 24/7 defense, their engagement felt like an extension of our internal security function from day one.",
      name: "Sarah Lopez",
      role: "Chief Risk Officer, Meridian Grid",
      score: "99.9% platform coverage",
    },
  ];

  return (
    <section id="testimonials" className="py-16 sm:py-20 lg:py-28">
      <div className={wrap}>
        <SectionHead eyebrow="Customer stories" title="Trusted by teams that cannot afford guesswork." sub="From growth-stage companies to regulated enterprises, we help security leaders move faster with confidence." />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {quotes.map((item, i) => (
            <Reveal key={item.name} delay={i * 90} className="rounded-xl border border-border bg-card p-7 shadow-glow">
              <div className="flex items-center gap-1 text-yellow-400">
                {Array.from({ length: 5 }).map((_, j) => <span key={j}>★</span>)}
              </div>
              <p className="mt-5 text-lg leading-8 text-foreground">“{item.quote}”</p>
              <div className="mt-8 border-t border-border pt-5">
                <p className="font-semibold">{item.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{item.role}</p>
              </div>
              <p className="mt-4 font-mono text-xs text-cyan">{item.score}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Pricing() {
  const { openContactModal } = useContactModal();

  const plans = [
    {
      name: "Starter",
      description: "For lean teams building a stronger security baseline.",
      price: "$1,200",
      cadence: "/month",
      featured: false,
      features: ["Threat monitoring", "Identity protection", "Quarterly advisory calls", "Security policy review"],
    },
    {
      name: "Growth",
      description: "For scaling organizations that need proactive coverage.",
      price: "$3,600",
      cadence: "/month",
      featured: true,
      features: ["Everything in Starter", "SOC coverage", "24/7 detection and alerting", "Custom response workflows"],
    },
    {
      name: "Enterprise",
      description: "For regulated and multi-team environments with custom needs.",
      price: "Custom",
      cadence: "",
      featured: false,
      features: ["Dedicated security team", "Custom integrations", "Executive reporting", "Onboarding and governance support"],
    },
  ];

  return (
    <section id="pricing" className="bg-surface/50 py-16 sm:py-20 lg:py-28">
      <div className={wrap}>
        <SectionHead eyebrow="Simple pricing" title="Choose the coverage model that matches your risk posture." sub="Clear plans, real outcomes, and room to expand as your environment grows." />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 80} className={`rounded-xl border p-7 ${plan.featured ? "border-primary bg-primary/5 shadow-glow" : "border-border bg-card"}`}>
              {plan.featured && <span className="inline-flex rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-medium text-cyan">Most popular</span>}
              <p className="mt-5 text-xl font-semibold">{plan.name}</p>
              <p className="mt-3 text-sm text-muted-foreground">{plan.description}</p>
              <div className="mt-6 flex items-end gap-2">
                <span className="font-display text-4xl font-semibold">{plan.price}</span>
                <span className="pb-2 text-sm text-muted-foreground">{plan.cadence}</span>
              </div>
              <ul className="mt-7 space-y-3 text-sm text-muted-foreground">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-success" />{feature}</li>
                ))}
              </ul>
              <button
                onClick={() => openContactModal(`${plan.name} Plan Request`)}
                className={`mt-8 inline-flex w-full justify-center rounded-lg px-4 py-3 font-medium transition-all ${plan.featured ? "bg-primary text-primary-foreground hover:shadow-glow" : "border border-border bg-background hover:border-primary hover:text-foreground"}`}
              >
                {plan.featured ? "Get started" : "Talk to sales"}
              </button>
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
    <section id="insights" className="py-16 sm:py-20 lg:py-28">
      <div className={wrap}>
        <SectionHead eyebrow="Security insights" title="Intelligence you can act on." />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {it.map(([t, d], i) => (
            <Reveal key={t} delay={i * 80}>
              <a href="#contact" className="group flex h-full flex-col rounded-xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/60">
                <span className="font-mono text-xs text-cyan">{t.toUpperCase()}</span>
                <p className="mt-6 flex-1 text-lg font-medium">{d}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground group-hover:text-foreground">Read report <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </a>
            </Reveal>
          ))}
        </div>

        {/* Live Zero-Day / CVE Intelligence Stream */}
        <Reveal delay={200}>
          <SecurityAdvisories />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- About ---------- */
export function About() {
  return (
    <section id="about" className="bg-surface/50 py-16 sm:py-20 lg:py-28">
      <div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
        <Reveal>
          <p className="eyebrow">About us</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl md:text-5xl">Security is not a feature.<br /><span className="text-gradient">It's the foundation.</span></h2>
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
  const { openContactModal } = useContactModal();

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-24 lg:py-32">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl" />
      <Reveal className={`${wrap} relative text-center`}>
        <p className="eyebrow">Is your organization ready</p>
        <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-semibold md:text-6xl">For the next threat?</h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">Identify your risks. Strengthen your defenses. Respond with confidence.</p>
        <button
          onClick={() => openContactModal("Enterprise Threat Defense")}
          className="group mt-10 inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-4 font-medium text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
        >
          Talk to a Security Expert <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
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
      <div className={`${wrap} grid gap-10 sm:grid-cols-2 md:grid-cols-3 md:gap-12 xl:grid-cols-[1.5fr_repeat(4,1fr)]`}>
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
              {ls.map((l) => {
                const solution = securitySolutions.find(
                  (item) => item.title === l || (l === "SOC" && item.slug === "security-operations"),
                );
                return (
                  <li key={l}>
                    {solution ? (
                      <Link
                        to="/solutions/$slug"
                        params={{ slug: solution.slug }}
                        className="hover:text-foreground"
                      >
                        {l}
                      </Link>
                    ) : (
                      <a href="#" className="hover:text-foreground">{l}</a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className={`${wrap} mt-10 border-t border-border pt-6 text-sm text-muted-foreground sm:mt-12 sm:pt-8`}>© 2026 Aegion. All rights reserved.</div>
    </footer>
  );
}
