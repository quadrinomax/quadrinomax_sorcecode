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
        <Reveal delay={100} className="mt-12">
          <figure className="mx-auto max-w-4xl overflow-hidden rounded-lg bg-[#002147] p-5 text-white sm:p-8">
            <h3 className="text-lg font-semibold sm:text-xl">The QuadrinoMAX Quad Framework</h3>
            <div className="mt-5 rounded-2xl border border-white/20 p-5 sm:p-7">
              <ol className="grid gap-x-8 gap-y-8 sm:grid-cols-2 sm:gap-y-10">
                {principles.map(({ title, subtitle, description, Icon }, index) => (
                  <li key={title} className="px-1">
                    <Icon className="h-6 w-6 text-white/80" aria-hidden="true" />
                    <p className="mt-3 font-mono text-xs text-white/55">0{index + 1}</p>
                    <h4 className="mt-2 font-semibold">{title}</h4>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/65">
                      {subtitle}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-white/75">{description}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-8 border-t border-white/20 pt-5 text-center text-sm font-semibold sm:mt-10 sm:pt-6 sm:text-base">
                QuadrinoMAX — Four Principles. One Trusted Partner.
              </p>
            </div>
            <figcaption className="pt-4 text-center text-xs text-white/70 sm:pt-5">
              Assess. Innovate. Deliver. Evolve.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

