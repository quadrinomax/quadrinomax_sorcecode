import { ChevronDown } from "lucide-react";
import { SectionHead, wrap } from "../shared";

export function FAQ() {
  const questions = [
    [
      "What does QuadrinoMAX represent?",
      "QuadrinoMAX represents our commitment to technology-driven innovation, advanced research, and security-focused solutions. Our Quad Framework — Assess, Innovate, Deliver, and Evolve — reflects the principles that guide our work.",
    ],
    [
      "What solutions does QuadrinoMAX specialize in?",
      "We focus on law enforcement technologies, research and development, consultancy, and cybersecurity services, translating technical expertise and research into practical solutions for evolving security and technology requirements.",
    ],
    [
      "How does the QuadrinoMAX Quad Framework work?",
      "We assess the challenge, innovate through research and technical expertise, deliver tailored solutions, and evolve through evaluation and continuous improvement. This structured approach aligns each engagement with its objectives.",
    ],
    [
      "How can QuadrinoMAX support your organization?",
      "We work with organizations to understand their operational challenges, identify suitable technologies, and explore tailored research, consultancy, and cybersecurity solutions. Every potential engagement begins by understanding your requirements and defining a practical path forward.",
    ],
  ];
  return (
    <section id="faq" className="bg-[#f3f1ee] py-24 sm:py-32">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[0.8fr_1.2fr]`}>
        <SectionHead
          eyebrow="Common questions"
          title={
            <>
              The QuadrinoMAX{" "}
              <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">
                Approach
              </span>
            </>
          }
        />
        <div className="space-y-3">
          {questions.map(([question, answer]) => (
            <details
              key={question}
              className="group rounded-lg border border-[#dcd8d3] bg-white p-5 open:border-[#002147]/30"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#002147]">
                {question}
                <ChevronDown
                  className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-4 pr-8 text-sm leading-relaxed text-[#5c6f84]">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

