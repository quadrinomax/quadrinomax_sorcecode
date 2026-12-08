import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useContactModal } from "@/components/site/ContactModal";
import { trainingPrograms } from "@/lib/training";
import { Reveal, SectionHead, wrap } from "../shared";

export function Training() {
  const participants = [
    ["Students and Graduates", "Academic learning, technical courses, and research internships."],
    ["Researchers and Academics", "Research development, specialist workshops, and fellowships."],
    [
      "Law Enforcement and Security Professionals",
      "Investigative technology, cyber preparedness, and tabletop exercises.",
    ],
    [
      "Organizations and Institutions",
      "Customized professional development and team capability building.",
    ],
  ];
  const methodology = [
    [
      "Learn",
      "Build conceptual understanding through structured instruction and guided learning materials.",
    ],
    [
      "Apply",
      "Develop practical skills through demonstrations, laboratory exercises, and realistic case studies.",
    ],
    [
      "Collaborate",
      "Encourage teamwork, research discussion, peer learning, and interdisciplinary problem-solving.",
    ],
    [
      "Evaluate",
      "Assess learning outcomes and identify opportunities for further professional development.",
    ],
  ];

  const { openContactModal } = useContactModal();
  const gridPrograms = trainingPrograms.slice(0, 6);
  const featuredProgram = trainingPrograms[6]!;
  const FeaturedIcon = featuredProgram.icon;

  return (
    <section id="training" className="bg-[#f3f1ee] py-24 sm:py-32 border-b border-[#dcd8d3]">
      <div className={wrap}>
        <SectionHead
          eyebrow="Training & Professional Development"
          title={
            <>
              Learn with Purpose. Research with Impact.{" "}
              <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">
                Train for Tomorrow.
              </span>
            </>
          }
          sub="We support students, researchers, working professionals, law enforcement personnel, government stakeholders, and organizations through academic learning, specialized technical training, research opportunities, and scenario-based exercises."
        />

        {/* 3x2 Clean Programme Cards Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {gridPrograms.map(
            ({ slug, num, title, image, imageAlt, subtitle, description, icon: Icon }, index) => (
              <Reveal key={slug} delay={Math.min(index * 70, 350)} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#dcd8d3] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#002147]/30 hover:shadow-lg">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={image}
                      alt={imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#002147]/55 via-transparent to-transparent" />
                    <span className="absolute right-4 top-4 rounded-full bg-[#002147]/85 px-3 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-sm">
                      {num}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e8eef6] text-[#002147]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5c6f84]">
                          {subtitle}
                        </p>
                      </div>

                      <h3 className="mt-4 text-lg font-semibold text-[#002147]">{title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#5c6f84]">
                        {description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#dcd8d3]/70 pt-4">
                      <Link
                        to="/training/$slug"
                        params={{ slug }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#002147] transition-colors hover:text-[#122f53]"
                      >
                        Explore programme details
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ),
          )}
        </div>

        {/* Featured Full-Width 7th Card */}
        <Reveal delay={200} className="mt-6">
          <article className="group grid overflow-hidden rounded-xl border border-[#dcd8d3] bg-white shadow-sm transition-all duration-300 hover:border-[#002147]/30 hover:shadow-lg lg:grid-cols-[0.95fr_1.35fr]">
            <div className="relative min-h-[220px] overflow-hidden lg:min-h-full">
              <img
                src={featuredProgram.image}
                alt={featuredProgram.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002147]/60 via-transparent to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-[#002147]/85 px-3 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-sm">
                {featuredProgram.num} · Simulation Lab
              </span>
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-9">
              <div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#e8eef6] text-[#002147]">
                    <FeaturedIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5c6f84]">
                    {featuredProgram.subtitle}
                  </p>
                </div>

                <h3 className="mt-4 text-xl font-semibold text-[#002147] sm:text-2xl">
                  {featuredProgram.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5c6f84]">
                  {featuredProgram.description}
                </p>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-[#dcd8d3]/70 pt-5">
                <Link
                  to="/training/$slug"
                  params={{ slug: featuredProgram.slug }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#002147] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#122f53]"
                >
                  Explore Simulation Training
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        </Reveal>

        <p className="mt-6 text-xs leading-relaxed text-[#5c6f84]">
          Programme delivery, eligibility, duration, supervision, funding, and selection depend on
          the individual programme. Practical activities take place in authorized environments, and
          tabletop exercises use simulations rather than live operational systems.
        </p>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold text-[#002147]">Who can participate?</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {participants.map(([title, description]) => (
                <div
                  key={title}
                  className="rounded-xl border border-[#dcd8d3] bg-white p-6 shadow-sm transition-colors hover:border-[#002147]/35"
                >
                  <h4 className="text-sm font-semibold text-[#002147]">{title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#5c6f84]">{description}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-[#002147]">Our training methodology</h3>
            <ol className="mt-6 space-y-3.5">
              {methodology.map(([title, description], index) => (
                <li
                  key={title}
                  className="flex items-start gap-4 rounded-xl border border-[#dcd8d3] bg-white p-5 shadow-sm transition-colors hover:border-[#002147]/35"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#e8eef6] font-mono text-xs font-semibold text-[#002147]">
                    0{index + 1}
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-[#002147]">{title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#5c6f84]">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#002147] p-8 text-white shadow-lg sm:flex-row sm:items-center sm:p-10">
          <div>
            <h3 className="text-xl font-semibold">Take the next step with QuadrinoMAX</h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">
              Tell us whether you are exploring a research career, strengthening professional
              skills, or preparing your organization for evolving challenges.
            </p>
          </div>
          <button
            onClick={() => openContactModal("Training and professional development")}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#002147] transition-colors hover:bg-[#f3f1ee]"
          >
            Enquire about training
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
