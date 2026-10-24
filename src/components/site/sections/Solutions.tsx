import { ArrowUpRight, Cloud, Lock, Fingerprint, Database, Globe } from "lucide-react";
import { Reveal, wrap } from "../shared";

export function Solutions() {
  const solutions = [
    {
      num: "01",
      title: "Cybersecurity Solutions",
      desc: "Security assessments, threat analysis, vulnerability management, and cyber risk mitigation.",
      icon: Lock,
    },
    {
      num: "02",
      title: "Digital and Cyber Forensics",
      desc: "Digital evidence examination, forensic investigations, incident analysis, and evidence preservation.",
      icon: Fingerprint,
    },
    {
      num: "03",
      title: "Artificial Intelligence and Machine Learning",
      desc: "AI-enabled analytics, intelligent automation, and responsible AI implementation.",
      icon: Database,
    },
    {
      num: "04",
      title: "Security Research and Development",
      desc: "Applied research, prototype development, and technology evaluation.",
      icon: Cloud,
    },
    {
      num: "05",
      title: "Drone and Emerging Technology Security",
      desc: "Research and advisory support for unmanned systems, counter-drone strategies, and associated security challenges.",
      icon: ArrowUpRight,
    },
    {
      num: "06",
      title: "Technology Strategy and Consulting",
      desc: "Technology roadmaps, security frameworks, governance, and digital transformation advisory.",
      icon: Globe,
    },
  ];

  return (
    <section id="solutions" className="bg-[#002147] text-white border-b border-white/10">
      {/* Top — intro block */}
      <div className={`${wrap} py-24 sm:py-32`}>
        <Reveal>
          <p className="eyebrow-dark text-xs tracking-[0.25em] text-[#a79d96] uppercase">
            Solutions
          </p>
          <h2 className="mt-6 max-w-4xl text-3xl sm:text-4xl md:text-5xl font-normal leading-tight tracking-tight text-white">
            Technology Solutions for a{" "}
            <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">
              Secure and Intelligent
            </span>{" "}
            Digital Future
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-10 grid gap-8 md:grid-cols-2 md:gap-12 max-w-5xl">
            <p className="text-base sm:text-lg text-white/80 leading-relaxed font-light">
              We deliver technology-driven solutions that help organizations strengthen
              cybersecurity, protect digital assets, investigate cyber incidents, and adopt emerging
              technologies responsibly. Our approach combines scientific research, technical
              expertise, and practical implementation to address complex challenges across digital
              environments.
            </p>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed font-light">
              Our solutions are designed to support organizations throughout their technology
              journey — from risk assessment and strategic planning to implementation,
              investigation, and continuous improvement.
            </p>
          </div>
        </Reveal>
      </div>

      {/* Divider */}
      <div className="border-t border-white/10" />

      {/* Solution cards grid */}
      <div className={`${wrap} py-20 sm:py-28`}>
        <div className="grid gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-3 rounded-lg overflow-hidden">
          {solutions.map((s, i) => (
            <Reveal key={s.num} delay={i * 60}>
              <div className="group relative flex flex-col gap-5 bg-[#002147] p-8 xl:p-10 transition-colors hover:bg-[#122f53] h-full">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#a79d96]">{s.num}</span>
                  <ArrowUpRight className="h-4 w-4 text-white/30 transition-all group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <s.icon className="h-7 w-7 text-white/80 mt-2" />
                <div>
                  <h3 className="text-base font-semibold uppercase tracking-wider text-white leading-snug">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65 font-light">{s.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

