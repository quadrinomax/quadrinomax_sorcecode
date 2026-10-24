import { ArrowRight } from "lucide-react";
import { useContactModal } from "@/components/site/ContactModal";
import { Reveal, SectionHead, wrap } from "../shared";

export function Insights() {
  const categories = [
    [
      "Research and Publications",
      "Research papers, technical studies, book chapters, and scholarly contributions.",
    ],
    [
      "Cybersecurity Insights",
      "Analysis of cyber threats, security practices, and digital resilience.",
    ],
    [
      "AI and Emerging Technologies",
      "Perspectives on AI applications, intelligent systems, and responsible innovation.",
    ],
    [
      "Digital Forensics",
      "Research on digital evidence, forensic techniques, and investigative technologies.",
    ],
    [
      "Policy and National Security",
      "Analysis of technology governance, drone security, and cyber policy developments.",
    ],
    ["Company News", "Project announcements, collaborations, events, and organizational updates."],
  ];
  const { openContactModal } = useContactModal();

  return (
    <section
      id="insights"
      className="bg-[#002147] text-white py-24 sm:py-32 border-b border-white/10"
    >
      <div className={wrap}>
        <SectionHead
          dark
          eyebrow="Insights"
          title={
            <>
              Knowledge That Advances{" "}
              <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">
                Technology and Security
              </span>
            </>
          }
          sub="We share perspectives on emerging cyber threats, advances in artificial intelligence, digital forensic methodologies, and technologies shaping the future of security."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(([title, description], index) => (
            <Reveal
              key={title}
              delay={index * 60}
              className="rounded-lg border border-white/10 bg-[#122f53] p-7"
            >
              <span className="font-mono text-xs font-semibold text-[#a79d96]">0{index + 1}</span>
              <h3 className="mt-5 text-base font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{description}</p>
            </Reveal>
          ))}
        </div>
        <button
          onClick={() => openContactModal("Insights and research")}
          className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white hover:text-white/75"
        >
          Explore our insights <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  );
}

