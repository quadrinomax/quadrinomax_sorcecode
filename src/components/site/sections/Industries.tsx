import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { SectionHead, wrap } from "../shared";

const inds: [string, string][] = [
  [
    "Government and Public Sector",
    "Support public institutions with security, technology advisory, and operationally informed research.",
  ],
  [
    "IT and Enterprise Organizations",
    "Strengthen digital trust, protect business information, and build sustainable technology capabilities.",
  ],
  [
    "Law Enforcement and Forensic Services",
    "Support digital evidence examination, forensic investigations, and investigative technology.",
  ],
  [
    "Energy and Critical Infrastructure",
    "Address resilience, data protection, and security priorities across essential services.",
  ],
  [
    "Education and Research Institutions",
    "Develop technical capability and support applied research, learning, and collaboration.",
  ],
  [
    "Aerospace, Drones and Emerging Technologies",
    "Explore security challenges and responsible practices for unmanned and emerging systems.",
  ],
];

export function Industries() {
  const [a, setA] = useState(0);
  return (
    <section id="industries" className="bg-[#f3f1ee] py-24 sm:py-32 border-b border-[#dcd8d3]">
      <div className={wrap}>
        <SectionHead
          eyebrow="Industries"
          title={
            <>
              Industry-Focused Expertise.{" "}
              <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">
                Real-World Challenges.
              </span>
            </>
          }
          sub="Every industry faces distinct challenges involving digital trust, operational resilience, data protection, and emerging technology. We adapt our services to sector-specific requirements, regulatory considerations, and operational priorities."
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

        <div
          key={a}
          className="mt-8 grid gap-6 rounded-lg border border-[#dcd8d3] bg-white p-8 sm:p-10 md:grid-cols-[1fr_auto] md:items-end animate-reveal"
        >
          <div>
            <span className="font-mono text-xs font-semibold text-[#a79d96]">
              0{a + 1} / 0{inds.length}
            </span>
            <h3 className="mt-3 text-2xl font-normal text-[#002147] sm:text-3xl">{inds[a]![0]}</h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5c6f84] sm:text-base">
              {inds[a]![1]}
            </p>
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

