import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight, ArrowUpRight, Cloud,
  Lock, Fingerprint, Database, ChevronDown, ChevronRight, ArrowLeft, Menu, X, Github, Linkedin, Twitter, Globe,
} from "lucide-react";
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

function SectionHead({
  eyebrow,
  title,
  sub,
  center,
  dark = false,
}: {
  eyebrow: string;
  title: ReactNode;
  sub?: string;
  center?: boolean;
  dark?: boolean;
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={dark ? "eyebrow-dark" : "eyebrow"}>{eyebrow}</p>
      <h2 className={`mt-3 text-2xl font-normal tracking-tight sm:text-3xl md:text-4xl ${dark ? "text-white" : "text-[#002147]"}`}>
        {title}
      </h2>
      {sub && <p className={`mt-4 text-sm sm:text-base leading-relaxed ${dark ? "text-white/70" : "text-[#5c6f84]"}`}>{sub}</p>}
    </Reveal>
  );
}

const wrap = "mx-auto w-full max-w-[1140px] px-6 lg:px-8";

/* ---------- Nav ---------- */
export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeFolder, setActiveFolder] = useState<"solutions" | "capabilities" | null>(null);
  const { openContactModal } = useContactModal();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) {
      setActiveFolder(null);
    }
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 bg-[#002147] text-white transition-all duration-300 ${scrolled ? "border-b border-white/10 shadow-sm backdrop-blur-md bg-[#002147]/95" : "border-b border-white/5"}`}>
      <div className={`${wrap} flex h-20 items-center justify-between`}>
        <a href="/#top" className="flex items-center gap-3">
          <img
            src="/quadrinomax-logo.png"
            alt="Quadrinomax Security"
            className="h-9 w-auto rounded bg-white p-1"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 text-[13px] tracking-wide text-white/80 lg:flex font-medium">
          {/* Group 1: Solutions */}
          <div className="group relative py-2">
            <button className="flex items-center gap-1.5 transition-colors hover:text-white uppercase tracking-wider text-xs font-semibold">
              Solutions <ChevronDown className="h-3 w-3 transition-transform group-hover:rotate-180 text-white/60" />
            </button>
            <div className="invisible absolute -left-4 top-full pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
              <div className="w-72 rounded-lg border border-[#002147]/10 bg-white p-3 text-[#002147] shadow-xl">
                <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#a79d96]">
                  Disciplines
                </div>
                {securitySolutions.map((solution) => (
                  <Link
                    key={solution.slug}
                    to="/solutions/$slug"
                    params={{ slug: solution.slug }}
                    className="block rounded-md px-3 py-2 text-xs font-medium text-[#002147] transition-colors hover:bg-[#f3f1ee]"
                  >
                    {solution.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Group 2: Capabilities & Platform */}
          <div className="group relative py-2">
            <button className="flex items-center gap-1.5 transition-colors hover:text-white uppercase tracking-wider text-xs font-semibold">
              Capabilities <ChevronDown className="h-3 w-3 transition-transform group-hover:rotate-180 text-white/60" />
            </button>
            <div className="invisible absolute -left-4 top-full pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
              <div className="w-64 rounded-lg border border-[#002147]/10 bg-white p-3 text-[#002147] shadow-xl">
                <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#a79d96]">
                  Platform
                </div>
                {[
                  ["Threat Lab", "/#simulator"],
                  ["Platform Architecture", "/#platform"],
                  ["Industries", "/#industries"],
                  ["Security Advisories", "/#insights"],
                ].map(([l, h]) => (
                  <a
                    key={l}
                    href={h}
                    className="block rounded-md px-3 py-2 text-xs font-medium text-[#002147] transition-colors hover:bg-[#f3f1ee]"
                  >
                    {l}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Standalone Links */}
          {[
            ["Pricing", "/#pricing"],
            ["Testimonials", "/#testimonials"],
            ["Company", "/#about"],
          ].map(([l, h]) => (
            <a
              key={l}
              href={h}
              className="uppercase tracking-wider text-xs font-semibold transition-colors hover:text-white text-white/80"
            >
              {l}
            </a>
          ))}
        </nav>

        {/* Right CTA and Language */}
        <div className="flex items-center gap-5">
          <div className="hidden items-center gap-1.5 text-xs text-white/60 xl:flex">
            <Globe className="h-3.5 w-3.5" />
            <span className="font-medium tracking-wider uppercase text-white/80">EN</span>
          </div>

          <button
            onClick={() => openContactModal("General Architecture Review")}
            className="hidden rounded-full bg-white px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#002147] transition-colors hover:bg-[#f3f1ee] sm:inline-flex"
          >
            Contact Us
          </button>

          <button
            className="p-1 text-white lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle Navigation"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Full-Screen Menu with Folder Style */}
      {open && (
        <div className="fixed inset-0 top-20 z-50 flex flex-col justify-between bg-[#002147] px-6 py-8 text-white lg:hidden overflow-y-auto">
          {activeFolder === null ? (
            <div className="space-y-4">
              <p className="eyebrow-dark text-xs mb-4">Navigation</p>
              
              {/* Folder 1: Solutions */}
              <button
                onClick={() => setActiveFolder("solutions")}
                className="flex w-full items-center justify-between border-b border-white/10 py-3.5 text-left text-lg font-normal tracking-wide text-white hover:text-[#a79d96]"
              >
                <span>Solutions</span>
                <ChevronRight className="h-4 w-4 text-white/60" />
              </button>

              {/* Folder 2: Capabilities */}
              <button
                onClick={() => setActiveFolder("capabilities")}
                className="flex w-full items-center justify-between border-b border-white/10 py-3.5 text-left text-lg font-normal tracking-wide text-white hover:text-[#a79d96]"
              >
                <span>Capabilities & Platform</span>
                <ChevronRight className="h-4 w-4 text-white/60" />
              </button>

              {/* Direct links */}
              {[
                ["Pricing", "/#pricing"],
                ["Testimonials", "/#testimonials"],
                ["Company", "/#about"],
                ["Threat Lab", "/#simulator"],
                ["Advisories", "/#insights"],
              ].map(([l, h]) => (
                <a
                  key={l}
                  href={h}
                  onClick={() => setOpen(false)}
                  className="block border-b border-white/10 py-3.5 text-lg font-normal tracking-wide text-white/90 hover:text-white"
                >
                  {l}
                </a>
              ))}
            </div>
          ) : activeFolder === "solutions" ? (
            <div className="space-y-4 animate-reveal">
              <button
                onClick={() => setActiveFolder(null)}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#a79d96] hover:text-white py-2"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back to main menu
              </button>
              <h3 className="text-xl font-semibold border-b border-white/10 pb-3 mt-2">Solutions</h3>
              <div className="space-y-1">
                {securitySolutions.map((solution) => (
                  <Link
                    key={solution.slug}
                    to="/solutions/$slug"
                    params={{ slug: solution.slug }}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-base text-white/80 hover:text-white"
                  >
                    {solution.title}
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4 animate-reveal">
              <button
                onClick={() => setActiveFolder(null)}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#a79d96] hover:text-white py-2"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back to main menu
              </button>
              <h3 className="text-xl font-semibold border-b border-white/10 pb-3 mt-2">Capabilities</h3>
              <div className="space-y-1">
                {[
                  ["Threat Lab Simulator", "/#simulator"],
                  ["Platform Architecture", "/#platform"],
                  ["Industries Protected", "/#industries"],
                  ["Security Advisories Feed", "/#insights"],
                ].map(([l, h]) => (
                  <a
                    key={l}
                    href={h}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-base text-white/80 hover:text-white"
                  >
                    {l}
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-white/10">
            <button
              onClick={() => { setOpen(false); openContactModal("Mobile Menu Consultation"); }}
              className="w-full rounded-full bg-white py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-[#002147]"
            >
              Contact Us
            </button>
            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-white/60">
              <Globe className="h-3.5 w-3.5" />
              <span>Language: English (EN)</span>
            </div>
          </div>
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
    <svg viewBox="0 0 960 480" className="absolute inset-0 h-full w-full opacity-20 pointer-events-none" preserveAspectRatio="xMidYMid slice" aria-hidden>
      {links.map(([a, b], i) => (
        <g key={i}>
          <line x1={nodes[a]![0]} y1={nodes[a]![1]} x2={nodes[b]![0]} y2={nodes[b]![1]} stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
        </g>
      ))}
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={2} fill="rgba(255,255,255,0.4)" />
      ))}
    </svg>
  );
}

export function Hero() {
  const { openContactModal } = useContactModal();

  return (
    <section id="top" className="relative overflow-hidden bg-[#002147] pt-36 pb-28 md:pt-48 md:pb-36 text-white border-b border-white/10">
      <div className="absolute inset-0 grid-bg-dark opacity-30" />
      <NetworkField />
      
      <div className={`${wrap} relative text-center max-w-4xl mx-auto`}>
        {/* Small uppercase label with wide letter spacing */}
        <p className="eyebrow-dark text-xs sm:text-sm tracking-[0.25em] text-[#a79d96]">
          Cybersecurity / AI-driven security
        </p>
        
        {/* Large, calm headline */}
        <h1 className="mt-8 text-4xl sm:text-6xl md:text-7xl font-normal leading-[1.08] tracking-tight text-white">
          Defend What Matters.<br />
          <span className="font-semibold text-white">Secure What Comes Next.</span>
        </h1>
        
        {/* Bold one-line subheading */}
        <p className="mt-8 text-lg sm:text-xl font-semibold text-white tracking-tight max-w-2xl mx-auto">
          Engineering autonomous resilience for an interconnected digital era.
        </p>

        {/* Short paragraph with key words in bold */}
        <p className="mt-4 max-w-2xl mx-auto text-base text-white/70 leading-relaxed font-light">
          <strong className="font-semibold text-white">Advanced cybersecurity solutions</strong> engineered to protect <strong className="font-semibold text-white">cloud infrastructure</strong>, identities, modern applications and enterprise data from <strong className="font-semibold text-white">zero-day threats</strong>.
        </p>
        
        {/* Simply styled CTA buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#solutions"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#002147] transition-colors hover:bg-[#f3f1ee]"
          >
            Explore Solutions <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </a>
          <button
            onClick={() => openContactModal("Cloud & AI Infrastructure Defense")}
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white/10"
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
  const integrations = [
    { name: "AWS", src: "/logos/AWS.svg", crop: false },
    { name: "Microsoft Azure", src: "/logos/Microsoft_Azure.svg", crop: false },
    { name: "Google Cloud", src: "/logos/Google-Cloud.png", crop: true },
    { name: "CrowdStrike", src: "/logos/crowdstrike-light.svg", crop: true },
    { name: "Cloudflare", src: "/logos/Cloudflare.svg", crop: false },
    { name: "Okta", src: "/logos/Okta.svg", crop: false },
  ] as const;

  return (
    <section className="border-b border-[#dcd8d3] bg-[#f3f1ee] py-12">
      <div className={`${wrap} flex flex-col items-center gap-6 md:flex-row md:gap-10`}>
        <p className="eyebrow shrink-0 text-center text-[#5c6f84] md:text-left text-xs tracking-widest uppercase">
          Integrates with your stack
        </p>
        <div className="grid w-full grid-cols-2 items-center gap-x-6 gap-y-4 sm:grid-cols-3 md:flex-1 md:grid-cols-6">
          {integrations.map((integration) => (
            <div key={integration.name} className="grid h-12 min-w-0 place-items-center px-2 opacity-75 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
              <img
                src={integration.src}
                alt={integration.name}
                className={`h-8 w-full ${integration.crop ? "object-cover" : "object-contain"}`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Threat landscape ("Building trust where it's essential" style section) ---------- */
export function Landscape() {
  const threats = [
    { n: "01", t: "Ransomware Attacks", d: "Encryption-based extortion targeting operations and backups.", i: Lock },
    { n: "02", t: "Identity Threats", d: "Phishing, credential theft and privilege abuse.", i: Fingerprint },
    { n: "03", t: "Cloud Breaches", d: "Misconfigurations and exposed workloads across providers.", i: Cloud },
    { n: "04", t: "Data Exfiltration", d: "Silent theft of sensitive and regulated information.", i: Database },
  ];
  const steps = ["Detect", "Analyze", "Respond", "Recover"];

  return (
    <section className="bg-[#f3f1ee] py-24 sm:py-32 border-b border-[#dcd8d3]">
      <div className={wrap}>
        {/* Short section title in uppercase with one word emphasized */}
        <SectionHead
          eyebrow="The threat landscape"
          title={<>THE THREAT <span className="font-semibold text-[#002147] underline decoration-[#a79d96] decoration-2 underline-offset-8">LANDSCAPE</span></>}
          sub="Modern organizations face increasingly complex digital threats."
        />

        {/* 4 equal columns/cards: title + one-sentence description, flat borders, no heavy shadows */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {threats.map((x, i) => (
            <Reveal key={x.n} delay={i * 80} className="rounded-lg border border-[#dcd8d3] bg-white p-7 transition-colors hover:border-[#002147]/40">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#a79d96]">{x.n}</span>
                <x.i className="h-4 w-4 text-[#002147]" />
              </div>
              <h3 className="mt-8 text-lg font-semibold text-[#002147] tracking-tight">{x.t}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#5c6f84]">{x.d}</p>
            </Reveal>
          ))}
        </div>

        {/* Process Steps */}
        <Reveal className="mt-16 sm:mt-20 border-t border-[#dcd8d3] pt-12">
          <p className="eyebrow text-center mb-6">We help you stay ahead</p>
          <ol
            aria-label="Our security process"
            className="mx-auto grid max-w-sm grid-cols-2 gap-3 sm:max-w-md sm:gap-4 md:flex md:max-w-none md:flex-wrap md:items-center md:justify-center md:gap-6"
          >
            {steps.map((step, i) => (
              <li key={step} className="flex min-w-0 items-center gap-3 md:gap-6">
                <span className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#002147]/20 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#002147] shadow-sm">
                  <span className="font-mono text-[10px] text-[#a79d96]">0{i + 1}</span>
                  {step}
                </span>
                {i < steps.length - 1 && <ArrowRight aria-hidden="true" className="hidden h-4 w-4 text-[#a79d96] md:block" />}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Solutions (Oxford Blue Dark Section) ---------- */
export function Solutions() {
  return (
    <section id="solutions" className="bg-[#002147] text-white py-24 sm:py-32 border-b border-white/10">
      <div className={wrap}>
        <SectionHead
          dark
          eyebrow="Our solutions"
          title={<>END-TO-END <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">PROTECTION</span>, ENGINEERED FOR SCALE</>}
          sub="Six disciplines, one coordinated defense — designed around how modern infrastructure actually works."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {securitySolutions.map((s, i) => (
            <Reveal key={s.slug} delay={i * 80}>
              <Link
                to="/solutions/$slug"
                params={{ slug: s.slug }}
                className="group relative block h-full rounded-lg border border-white/10 bg-[#122f53] p-8 transition-all hover:border-white/30 hover:bg-[#122f53]/90"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-xs font-semibold text-[#a79d96]">0{i + 1}</span>
                  <ArrowUpRight className="h-4 w-4 text-white/50 transition-all group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <s.icon className="mt-8 h-7 w-7 text-white/90" />
                <h3 className="mt-5 text-lg font-semibold uppercase tracking-wider text-white">{s.title}</h3>
                <p className="mt-3 text-xs leading-relaxed text-white/70">{s.description}</p>
                <p className="mt-6 font-mono text-[11px] text-[#a79d96]">{s.tags}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Architecture (Off-white light section) ---------- */
export function Architecture() {
  const Node = ({ x, y, label, hl }: { x: number; y: number; label: string; hl?: boolean }) => (
    <g>
      <rect
        x={x - 80}
        y={y - 22}
        width="160"
        height="44"
        rx="6"
        fill={hl ? "#002147" : "#ffffff"}
        stroke={hl ? "#002147" : "#dcd8d3"}
        strokeWidth="1"
      />
      <text
        x={x}
        y={y + 5}
        textAnchor="middle"
        fill={hl ? "#ffffff" : "#002147"}
        fontFamily="Poppins, sans-serif"
        fontSize="12"
        fontWeight="600"
        letterSpacing="1.5"
      >
        {label}
      </text>
    </g>
  );
  const paths = ["M400 62 V128", "M400 172 V210 H160 V258", "M400 172 V258", "M400 172 V210 H640 V258", "M160 302 V350 H400 V388", "M400 302 V388", "M640 302 V350 H400 V388", "M400 432 V488"];
  return (
    <section id="platform" className="bg-[#f3f1ee] py-24 sm:py-32 border-b border-[#dcd8d3]">
      <div className={wrap}>
        <SectionHead
          center
          eyebrow="Security architecture"
          title={<>EVERY LAYER, <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">CONNECTED</span></>}
          sub="Traffic is inspected at the edge, correlated across endpoints, cloud and network, and resolved by our SOC in real time."
        />
        <Reveal className="mt-14">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-lg border border-[#dcd8d3] bg-white p-6 md:p-10 shadow-sm">
            <svg viewBox="0 0 800 540" className="relative w-full">
              {paths.map((d, i) => (
                <g key={i}>
                  <path d={d} fill="none" stroke="#dcd8d3" strokeWidth="1.5" />
                  <path d={d} fill="none" stroke="#002147" strokeWidth="1.5" className="animate-dash" style={{ animationDelay: `${i * 0.2}s` }} />
                </g>
              ))}
              <Node x={400} y={40} label="INTERNET" />
              <Node x={400} y={150} label="FIREWALL" hl />
              <Node x={160} y={280} label="ENDPOINT" />
              <Node x={400} y={280} label="CLOUD" />
              <Node x={640} y={280} label="NETWORK" />
              <Node x={400} y={410} label="SOC / SIEM" hl />
              <g>
                <rect x={300} y={488} width="200" height="44" rx="6" fill="#122f53" stroke="#002147" />
                <text x={400} y={515} textAnchor="middle" fill="#ffffff" fontFamily="Poppins, sans-serif" fontSize="12" fontWeight="600" letterSpacing="1.5">THREAT RESPONSE</text>
              </g>
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- SOC Dashboard (Oxford Blue Dark Section) ---------- */
export function Dashboard() {
  return (
    <section className="bg-[#002147] text-white py-24 sm:py-32 border-b border-white/10">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-[1fr_1.3fr]`}>
        <SectionHead
          dark
          eyebrow="Security operations"
          title={<>FULL VISIBILITY. <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">ZERO GUESSWORK.</span></>}
          sub="Our analysts and detection engine work from a single source of truth — correlating millions of signals into a handful of actionable decisions."
        />
        <Reveal>
          <div className="rounded-lg border border-white/15 bg-[#122f53] p-6 md:p-8">
            <div className="flex flex-col items-start gap-3 border-b border-white/10 pb-4 md:flex-row md:items-center md:justify-between md:gap-0">
              <p className="font-mono text-xs tracking-widest text-[#a79d96] uppercase">SECURITY OPERATIONS CENTER</p>
              <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-white/5 px-3 py-1 font-mono text-xs text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> THREAT LEVEL · LOW
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 py-6">
              {[["Threats", "128", "text-white"], ["Incidents", "04", "text-amber-300"], ["Assets", "8,421", "text-white"]].map(([l, v, c]) => (
                <div key={l} className="rounded border border-white/10 bg-[#002147]/60 p-3 sm:p-4">
                  <p className="text-[11px] uppercase tracking-wider text-white/60">{l}</p>
                  <p className={`mt-2 font-display text-2xl sm:text-3xl font-semibold ${c}`}>{v}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-white/60 font-mono">Threat activity · 24h</p>
            <svg viewBox="0 0 400 100" className="mt-3 h-24 w-full">
              <defs>
                <linearGradient id="ar" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity=".15" /><stop offset="1" stopColor="#ffffff" stopOpacity="0" /></linearGradient>
              </defs>
              <path d="M0 80 L40 72 L70 76 L100 40 L130 70 L170 66 L200 74 L230 30 L260 62 L300 58 L330 70 L370 50 L400 60 V100 H0Z" fill="url(#ar)" />
              <path d="M0 80 L40 72 L70 76 L100 40 L130 70 L170 66 L200 74 L230 30 L260 62 L300 58 L330 70 L370 50 L400 60" fill="none" stroke="#a79d96" strokeWidth="1.5" />
            </svg>
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-xs md:grid-cols-3">
              {["Endpoint", "Network", "Cloud"].map((x) => (
                <span key={x} className="flex items-center gap-2 text-white/70">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />{x} protected
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Industries ("Building trust where it's essential" pattern) ---------- */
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
    <section id="industries" className="bg-[#f3f1ee] py-24 sm:py-32 border-b border-[#dcd8d3]">
      <div className={wrap}>
        <SectionHead
          eyebrow="Industries we protect"
          title={<>SECURITY SHAPED TO YOUR <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">SECTOR</span></>}
          sub="Tailored defensive postures matching regulatory, threat, and architectural realities."
        />

        <div className="mt-10 flex flex-wrap gap-2">
          {inds.map(([n], i) => (
            <button
              key={n}
              onClick={() => setA(i)}
              aria-pressed={a === i}
              className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all ${
                a === i
                  ? "border-[#002147] bg-[#002147] text-white"
                  : "border-[#dcd8d3] bg-white text-[#5c6f84] hover:border-[#002147]/50 hover:text-[#002147]"
              }`}
            >
              {n}
            </button>
          ))}
        </div>

        <div key={a} className="mt-8 grid gap-6 rounded-lg border border-[#dcd8d3] bg-white p-8 sm:p-10 md:grid-cols-[1fr_auto] md:items-end animate-reveal">
          <div>
            <span className="font-mono text-xs font-semibold text-[#a79d96]">0{a + 1} / 0{inds.length}</span>
            <h3 className="mt-3 text-2xl font-normal text-[#002147] sm:text-3xl">{inds[a]![0]}</h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5c6f84] sm:text-base">{inds[a]![1]}</p>
          </div>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#002147] hover:text-[#122f53]"
          >
            Explore {inds[a]![0].split(" ")[0]} Security
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </a>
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
    <section className="bg-[#f3f1ee] border-b border-[#dcd8d3] py-20">
      <div className={`${wrap} grid gap-8 md:grid-cols-4`}>
        {m.map((x, i) => (
          <Reveal key={x.l} delay={i * 80} className="border-l border-[#002147]/20 pl-6">
            <p className="font-display text-4xl sm:text-5xl font-normal text-[#002147] tracking-tight">
              <Count to={x.v} suffix={x.s} decimals={x.d ?? 0} />
            </p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#5c6f84]">{x.l}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Ecosystem ("Building trust where it's essential" pattern) ---------- */
export function Ecosystem() {
  const platforms = [
    { name: "AWS", src: "/logos/AWS.svg" },
    { name: "Microsoft", src: "/logos/Microsoft.svg" },
    { name: "CrowdStrike", src: "/logos/crowdstrike-light.svg" },
    { name: "Cloudflare", src: "/logos/Cloudflare.svg" },
    { name: "Cisco", src: "/logos/Cisco.svg" },
    { name: "Fortinet", src: "/logos/Fortinet.svg" },
  ] as const;

  return (
    <section className="bg-[#002147] text-white py-24 sm:py-32 border-b border-white/10">
      <div className={`${wrap} grid gap-14 lg:grid-cols-2`}>
        <div>
          <SectionHead
            dark
            eyebrow="Security ecosystem"
            title={<>BUILT ON THE PLATFORMS YOU <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">TRUST</span></>}
            sub="Engineered to seamlessly coordinate with leading cloud providers and security platforms."
          />
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {platforms.map((platform) => (
              <div key={platform.name} className="grid h-20 place-items-center rounded border border-white/10 bg-[#122f53] px-4 transition-colors hover:border-white/30">
                <img
                  src={platform.src}
                  alt={platform.name}
                  className="h-8 w-24 object-contain brightness-0 invert opacity-80"
                />
              </div>
            ))}
          </div>
        </div>
        <div>
          <SectionHead
            dark
            eyebrow="Frameworks & expertise"
            title={<>ALIGNED TO RECOGNIZED <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">STANDARDS</span></>}
            sub="Certified methodologies and verified threat modeling frameworks."
          />
          <div className="mt-10 flex flex-wrap gap-2.5">
            {["ISO 27001", "SOC 2", "NIST CSF", "MITRE ATT&CK", "CISSP", "OSCP", "CompTIA Security+"].map((c) => (
              <span key={c} className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white">
                {c}
              </span>
            ))}
          </div>
          <p className="mt-6 text-xs text-white/60">Framework alignment and team credentials. Continuous verification across operations.</p>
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
    <section className="bg-[#f3f1ee] py-24 sm:py-32 border-b border-[#dcd8d3]">
      <div className={wrap}>
        <SectionHead
          eyebrow="Case studies"
          title={<>PROOF, NOT <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">PROMISES</span></>}
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {cs.map((c, i) => (
            <Reveal key={c.t} delay={i * 80}>
              <a href="#insights" className="group block rounded-lg border border-[#dcd8d3] bg-white p-8 transition-colors hover:border-[#002147]/50">
                <p className="eyebrow text-xs">{c.s}</p>
                <h3 className="mt-4 text-xl font-normal text-[#002147] tracking-tight">{c.t}</h3>
                <div className="mt-8 flex items-center justify-between border-t border-[#dcd8d3] pt-4">
                  <span className="font-mono text-xs font-medium text-emerald-700">{c.r}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#a79d96] transition-transform group-hover:text-[#002147] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
      quote: "Quadrinomax gave us a single operational view across cloud, identity, and endpoint security. We cut incident response time by 58% in one quarter.",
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
    <section id="testimonials" className="bg-[#002147] text-white py-24 sm:py-32 border-b border-white/10">
      <div className={wrap}>
        <SectionHead
          dark
          eyebrow="Customer stories"
          title={<>TRUSTED BY TEAMS THAT <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">DEMAND RIGOR</span></>}
          sub="From growth-stage companies to regulated enterprises, we help security leaders move faster with confidence."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {quotes.map((item, i) => (
            <Reveal key={item.name} delay={i * 80} className="rounded-lg border border-white/10 bg-[#122f53] p-7">
              <div className="flex items-center gap-1 text-amber-300 text-xs">
                {Array.from({ length: 5 }).map((_, j) => <span key={j}>★</span>)}
              </div>
              <p className="mt-5 text-sm leading-relaxed text-white/85">“{item.quote}”</p>
              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="font-semibold text-white text-sm">{item.name}</p>
                <p className="text-xs text-white/60">{item.role}</p>
              </div>
              <p className="mt-3 font-mono text-[11px] text-[#a79d96]">{item.score}</p>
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
    <section id="pricing" className="bg-[#f3f1ee] py-24 sm:py-32 border-b border-[#dcd8d3]">
      <div className={wrap}>
        <SectionHead
          eyebrow="Simple pricing"
          title={<>CHOOSE YOUR <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">COVERAGE</span></>}
          sub="Clear plans, real outcomes, and room to expand as your environment grows."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal
              key={plan.name}
              delay={i * 80}
              className={`rounded-lg border p-8 bg-white ${
                plan.featured ? "border-[#002147] ring-1 ring-[#002147]" : "border-[#dcd8d3]"
              }`}
            >
              {plan.featured && (
                <span className="inline-flex rounded-full bg-[#002147] px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white">
                  Most popular
                </span>
              )}
              <p className="mt-4 text-xl font-normal text-[#002147]">{plan.name}</p>
              <p className="mt-2 text-xs text-[#5c6f84]">{plan.description}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-4xl font-semibold text-[#002147]">{plan.price}</span>
                <span className="text-xs text-[#5c6f84]">{plan.cadence}</span>
              </div>
              <ul className="mt-6 space-y-2.5 text-xs text-[#5c6f84]">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#002147]" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => openContactModal(`${plan.name} Plan Request`)}
                className={`mt-8 inline-flex w-full justify-center rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  plan.featured
                    ? "bg-[#002147] text-white hover:bg-[#122f53]"
                    : "border border-[#dcd8d3] bg-white text-[#002147] hover:border-[#002147]"
                }`}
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
    <section id="insights" className="bg-[#002147] text-white py-24 sm:py-32 border-b border-white/10">
      <div className={wrap}>
        <SectionHead
          dark
          eyebrow="Security insights"
          title={<>INTELLIGENCE YOU CAN <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">ACT ON</span></>}
          sub="Continuous threat research and strategic analysis."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {it.map(([t, d], i) => (
            <Reveal key={t} delay={i * 80}>
              <a
                href="#contact"
                className="group flex h-full flex-col justify-between rounded-lg border border-white/10 bg-[#122f53] p-7 transition-colors hover:border-white/30"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold text-[#a79d96] tracking-wider uppercase">{t}</span>
                  <p className="mt-4 text-base font-normal text-white leading-snug">{d}</p>
                </div>
                <span className="mt-8 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white/70 group-hover:text-white">
                  Read report <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        {/* Live Zero-Day / CVE Intelligence Stream */}
        <Reveal delay={120}>
          <SecurityAdvisories />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- About ---------- */
export function About() {
  return (
    <section id="about" className="bg-[#f3f1ee] py-24 sm:py-32 border-b border-[#dcd8d3]">
      <div className={`${wrap} grid gap-14 lg:grid-cols-2`}>
        <Reveal>
          <p className="eyebrow">About us</p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-normal text-[#002147] tracking-tight">
            Security is not a feature.<br />
            <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">It's the foundation.</span>
          </h2>
          <p className="mt-6 max-w-lg text-sm sm:text-base leading-relaxed text-[#5c6f84]">
            We help organizations build resilient digital environments through intelligence-led defense, engineering rigor and round-the-clock vigilance.
          </p>
          <a
            href="#contact"
            className="group mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#002147] hover:text-[#122f53]"
          >
            Our Story <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            ["Our Mission", "Make world-class security accessible to every organization."],
            ["Our Expertise", "Offensive and defensive specialists across cloud, identity and OT."],
            ["Our Approach", "Intelligence-led, measurable, and engineered for your environment."],
            ["Our Team", "Analysts, engineers and researchers on watch 24/7."],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 80} className="rounded-lg border border-[#dcd8d3] bg-white p-6">
              <h3 className="font-semibold text-sm text-[#002147]">{t}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#5c6f84]">{d}</p>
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
    <section id="contact" className="relative overflow-hidden bg-[#002147] text-white py-28 sm:py-36 border-b border-white/10">
      <div className="absolute inset-0 grid-bg-dark opacity-20" />
      <Reveal className={`${wrap} relative text-center max-w-3xl mx-auto`}>
        <p className="eyebrow-dark text-xs tracking-[0.25em] text-[#a79d96]">Is your organization ready</p>
        <h2 className="mt-6 text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight text-white">
          For the <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">next threat?</span>
        </h2>
        <p className="mt-6 max-w-lg mx-auto text-sm sm:text-base text-white/70 leading-relaxed font-light">
          Identify your risks. Strengthen your defenses. Respond with confidence.
        </p>
        <button
          onClick={() => openContactModal("Enterprise Threat Defense")}
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#002147] transition-colors hover:bg-[#f3f1ee]"
        >
          Talk to a Security Expert <ArrowRight className="h-3.5 w-3.5" />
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
    <footer className="bg-[#002147] text-white py-16">
      <div className={`${wrap} grid gap-12 md:grid-cols-[1.5fr_repeat(4,1fr)]`}>
        <div>
          <div className="flex items-center gap-2">
            <img
              src="/quadrinomax-logo.png"
              alt="Quadrinomax Security"
              className="h-9 w-auto rounded bg-white p-1"
            />
          </div>
          <p className="mt-4 max-w-xs text-xs text-white/60 leading-relaxed">
            Protecting organizations in an evolving digital world.
          </p>
          <p className="mt-3 text-xs text-white/40">
            Contact: security@quadrinomax.com
          </p>
          <div className="mt-5 flex gap-4 text-white/60">
            <a href="#" aria-label="LinkedIn" className="hover:text-white transition-colors"><Linkedin className="h-4 w-4" /></a>
            <a href="#" aria-label="X" className="hover:text-white transition-colors"><Twitter className="h-4 w-4" /></a>
            <a href="#" aria-label="GitHub" className="hover:text-white transition-colors"><Github className="h-4 w-4" /></a>
          </div>
        </div>
        {cols.map(([h, ls]) => (
          <div key={h}>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#a79d96]">{h}</p>
            <ul className="mt-4 space-y-2 text-xs text-white/60">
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
                        className="hover:text-white transition-colors"
                      >
                        {l}
                      </Link>
                    ) : (
                      <a href="#" className="hover:text-white transition-colors">{l}</a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className={`${wrap} mt-12 flex flex-col sm:flex-row items-center justify-between border-t border-white/10 pt-6 text-xs text-white/50 gap-4`}>
        <span>© 2026 Quadrinomax Security. All rights reserved.</span>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Security Advisories</a>
        </div>
      </div>
    </footer>
  );
}
