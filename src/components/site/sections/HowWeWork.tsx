import { ArrowRight, Fingerprint, Lightbulb, ShieldCheck } from "lucide-react";
import { Reveal, SectionHead, wrap } from "../shared";

export function HowWeWork() {
  const principles = [
    {
      title: "Understand & Assess",
      subtitle: "Strategic assessment",
      description:
        "Understand client requirements, operational environments, security risks, and technical challenges. Define clear objectives, identify priorities, and establish an informed direction for each project.",
      Icon: Fingerprint,
    },
    {
      title: "Research & Innovate",
      subtitle: "Scientific and technical excellence",
      description:
        "Apply research methodologies, technical analysis, and emerging technologies to develop, evaluate, and refine solutions, with a focus on evidence-informed decisions and practical applicability.",
      Icon: Lightbulb,
    },
    {
      title: "Develop & Deliver",
      subtitle: "Purpose-driven implementation",
      description:
        "Translate requirements and research findings into tailored technology solutions, consultancy, and cybersecurity strategies within a defined scope and applicable legal and ethical requirements.",
      Icon: ArrowRight,
    },
    {
      title: "Validate & Evolve",
      subtitle: "Trust, security, and continuous improvement",
      description:
        "Evaluate outcomes against agreed objectives, assess relevant security and performance considerations, and identify opportunities for improvement through responsible practices and continued collaboration.",
      Icon: ShieldCheck,
    },
  ];

  return (
    <section id="how-we-work" className="bg-white py-24 sm:py-32 border-b border-[#dcd8d3]">
      <div className={wrap}>
        <SectionHead
          eyebrow="How we work"
          title={
            <>
              The QuadrinoMAX Framework —{" "}
              <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">
                Four Principles. One Commitment.
              </span>
            </>
          }
          sub="Every challenge demands a structured approach. Our framework combines strategic assessment, research-led innovation, purposeful delivery, and continuous improvement to create practical, secure, and sustainable technology solutions."
        />

        <Reveal delay={100} className="mt-14">
          <figure className="relative overflow-hidden rounded-2xl border border-[#002147]/20 bg-[#001a38] p-6 text-white shadow-xl sm:p-10 lg:p-12">
            {/* Subtle background accent */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(167,157,150,0.12),transparent_55%)]" />

            {/* Framework Header */}
            <div className="relative flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#a79d96]">
                  Methodology
                </span>
                <h3 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  The QuadrinoMAX Quad Framework
                </h3>
              </div>
              <span className="inline-flex w-fit items-center rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-white/80">
                Assess · Innovate · Deliver · Evolve
              </span>
            </div>

            {/* 2x2 Elevated Principle Cards */}
            <ol className="relative mt-8 grid gap-5 sm:grid-cols-2 lg:gap-6">
              {principles.map(({ title, subtitle, description, Icon }, index) => (
                <li
                  key={title}
                  className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#002552]/75 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#a79d96]/50 hover:bg-[#002c61] hover:shadow-lg sm:p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition-colors group-hover:border-[#a79d96]/40 group-hover:bg-white/15">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs font-semibold text-[#a79d96]">
                        0{index + 1}
                      </span>
                    </div>

                    <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#a79d96]">
                      {subtitle}
                    </p>
                    <h4 className="mt-1.5 text-lg font-semibold text-white sm:text-xl">
                      {title}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-white/75">{description}</p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Framework Footer Bar */}
            <figcaption className="relative mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-center sm:flex-row sm:text-left">
              <p className="text-sm font-semibold text-white sm:text-base">
                QuadrinoMAX — Four Principles. One Trusted Partner.
              </p>
              <span className="font-mono text-xs uppercase tracking-widest text-white/55">
                Structured Security Delivery
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
