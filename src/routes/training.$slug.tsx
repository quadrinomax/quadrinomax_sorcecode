import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, GraduationCap } from "lucide-react";
import { Footer, Nav } from "@/components/site/Sections";
import { useContactModal } from "@/components/site/ContactModal";
import { breadcrumbJsonLd, buildPageHead, serviceJsonLd } from "@/lib/seo";
import { trainingPrograms } from "@/lib/training";

export const Route = createFileRoute("/training/$slug")({
  head: ({ params }) => {
    const program = trainingPrograms.find((item) => item.slug === params.slug);
    if (!program) {
      return buildPageHead({
        title: "Training & Development — QuadrinoMAX Security",
        description: "Explore QuadrinoMAX training and development programmes.",
        path: `/training/${params.slug}`,
        noIndex: true,
      });
    }
    const path = `/training/${program.slug}`;
    return buildPageHead({
      title: `${program.title} — QuadrinoMAX Training`,
      description: `${program.description} ${program.overview}`,
      path,
      image: program.image,
      keywords: [program.title, ...program.items, "QuadrinoMAX Training"],
      jsonLd: [
        serviceJsonLd({
          name: program.title,
          description: program.description,
          path,
          category: "Training & Professional Development",
        }),
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Training", path: "/#training" },
          { name: program.title, path },
        ]),
      ],
    });
  },
  component: TrainingProgramPage,
});

function TrainingProgramPage() {
  const { slug } = Route.useParams();
  const program = trainingPrograms.find((item) => item.slug === slug);
  const { openContactModal } = useContactModal();

  if (!program) {
    throw notFound();
  }

  const Icon = program.icon;
  const relatedPrograms = trainingPrograms.filter((item) => item.slug !== program.slug);

  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[#002147] pt-32 pb-24 sm:pt-40 sm:pb-32 text-white border-b border-white/10">
          <div className="absolute inset-0 grid-bg-dark opacity-20 pointer-events-none" />
          <div className="mx-auto max-w-[1140px] px-6 lg:px-8">
            <Link
              to="/"
              hash="training"
              className="relative inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/60 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All training programmes
            </Link>

            <div className="relative mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
              <div>
                <span className="grid h-12 w-12 place-items-center rounded-lg border border-white/15 bg-[#122f53]">
                  <Icon className="h-6 w-6 text-white" />
                </span>
                <p className="eyebrow-dark mt-6 text-xs tracking-[0.25em] text-[#a79d96]">
                  Programme {program.num} · {program.subtitle}
                </p>
                <h1 className="mt-3 text-3xl sm:text-5xl font-normal text-white tracking-tight">
                  {program.title}
                </h1>
                <p className="mt-6 text-base sm:text-lg text-white/75 leading-relaxed font-light">
                  {program.description} {program.overview}
                </p>
                <button
                  onClick={() => openContactModal(program.title)}
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-xs font-semibold uppercase tracking-wider text-[#002147] transition-colors hover:bg-[#f3f1ee]"
                >
                  Enquire about this programme
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="overflow-hidden rounded-xl border border-white/15 bg-[#122f53] shadow-xl">
                <img
                  src={program.image}
                  alt={program.imageAlt}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Curriculum & Modules Section */}
        <section className="bg-[#f3f1ee] py-24 sm:py-32 border-b border-[#dcd8d3]">
          <div className="mx-auto grid max-w-[1140px] gap-12 px-6 lg:px-8 lg:grid-cols-[1fr_1.15fr]">
            <div>
              <p className="eyebrow text-xs">Programme Structure</p>
              <h2 className="mt-3 text-2xl sm:text-4xl font-normal text-[#002147] tracking-tight">
                CURRICULUM &{" "}
                <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">
                  KEY MODULES
                </span>
              </h2>
              <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#5c6f84]">
                {program.overview}
              </p>
              <p className="mt-4 text-xs leading-relaxed text-[#5c6f84]/90">
                Programme delivery, eligibility, duration, supervision, funding, and selection
                depend on the individual programme. Practical activities take place in authorized
                environments, and tabletop exercises use simulations rather than live operational
                systems.
              </p>
            </div>

            <div className="rounded-xl border border-[#dcd8d3] bg-white p-7 sm:p-9 shadow-sm">
              <div className="flex items-center gap-3">
                <GraduationCap className="h-5 w-5 text-[#002147]" />
                <h3 className="text-lg font-medium text-[#002147]">What this programme covers</h3>
              </div>
              <ul className="mt-6 space-y-3.5">
                {program.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-xs sm:text-sm leading-relaxed text-[#5c6f84]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#002147]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Learning Outcomes */}
        <section className="bg-[#002147] text-white py-24 sm:py-32 border-b border-white/10">
          <div className="mx-auto max-w-[1140px] px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="eyebrow-dark text-xs">Expected Outcomes</p>
              <h2 className="mt-3 text-2xl sm:text-4xl font-normal text-white tracking-tight">
                PRACTICAL{" "}
                <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">
                  CAPABILITY
                </span>{" "}
                YOU GAIN
              </h2>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {program.outcomes.map((outcome, index) => (
                <div key={outcome} className="rounded-lg border border-white/10 bg-[#122f53] p-7">
                  <span className="font-mono text-xs font-semibold text-[#a79d96]">
                    0{index + 1}
                  </span>
                  <p className="mt-4 text-xs sm:text-sm leading-relaxed text-white/85">{outcome}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Explore Other Programmes */}
        <section className="bg-[#f3f1ee] py-24 sm:py-32 border-b border-[#dcd8d3]">
          <div className="mx-auto max-w-[1140px] px-6 lg:px-8">
            <p className="eyebrow text-xs">Explore more</p>
            <h2 className="mt-3 text-2xl sm:text-4xl font-normal text-[#002147] tracking-tight">
              OTHER{" "}
              <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">
                TRAINING
              </span>{" "}
              PROGRAMMES
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedPrograms.map((related) => (
                <Link
                  key={related.slug}
                  to="/training/$slug"
                  params={{ slug: related.slug }}
                  className="group rounded-lg border border-[#dcd8d3] bg-white p-7 transition-colors hover:border-[#002147]/50"
                >
                  <div className="flex items-center justify-between">
                    <related.icon className="h-5 w-5 text-[#002147]" />
                    <ArrowRight className="h-4 w-4 text-[#a79d96] transition-transform group-hover:translate-x-1 group-hover:text-[#002147]" />
                  </div>
                  <h3 className="mt-5 text-base font-medium text-[#002147]">{related.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5c6f84]">
                    {related.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#002147] text-white py-24 sm:py-32">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <p className="eyebrow-dark text-xs tracking-[0.25em] text-[#a79d96]">
              Take the next step
            </p>
            <h2 className="mt-4 text-3xl sm:text-5xl font-normal text-white tracking-tight">
              Enroll or schedule{" "}
              <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">
                {program.title}
              </span>
              .
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base text-white/70 leading-relaxed font-light">
              Share your team size, learning objectives, or academic collaboration goals with our
              training coordinators.
            </p>
            <button
              onClick={() => openContactModal(program.title)}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-xs font-semibold uppercase tracking-wider text-[#002147] transition-colors hover:bg-[#f3f1ee]"
            >
              Enquire about programme
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
