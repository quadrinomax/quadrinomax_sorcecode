import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from "lucide-react";
import { Footer, Nav } from "@/components/site/Sections";
import { useContactModal } from "@/components/site/ContactModal";
import { industriesData } from "@/lib/industries";
import { breadcrumbJsonLd, buildPageHead, serviceJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/industries/$slug")({
  head: ({ params }) => {
    const industry = industriesData.find((item) => item.slug === params.slug);
    if (!industry) {
      return buildPageHead({
        title: "Industries — QuadrinoMAX Security",
        description: "Explore QuadrinoMAX industry-focused security solutions.",
        path: `/industries/${params.slug}`,
        noIndex: true,
      });
    }
    const path = `/industries/${industry.slug}`;
    return buildPageHead({
      title: `${industry.name} — QuadrinoMAX Security`,
      description: `${industry.description} ${industry.overview}`,
      path,
      keywords: [industry.name, ...industry.points, "QuadrinoMAX"],
      jsonLd: [
        serviceJsonLd({
          name: `${industry.name} Security`,
          description: industry.description,
          path,
          category: industry.name,
        }),
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Industries", path: "/#industries" },
          { name: industry.name, path },
        ]),
      ],
    });
  },
  component: IndustryPage,
});

function IndustryPage() {
  const { slug } = Route.useParams();
  const industry = industriesData.find((item) => item.slug === slug);
  const { openContactModal } = useContactModal();

  if (!industry) {
    throw notFound();
  }

  const Icon = industry.icon;
  const relatedIndustries = industriesData.filter((item) => item.slug !== industry.slug);

  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        {/* Industry Hero (Oxford Blue Dark Section) */}
        <section className="relative overflow-hidden bg-[#002147] pt-32 pb-24 sm:pt-40 sm:pb-32 text-white border-b border-white/10">
          <div className="absolute inset-0 grid-bg-dark opacity-20 pointer-events-none" />
          <div className="mx-auto max-w-[1140px] px-6 lg:px-8">
            <Link
              to="/"
              hash="industries"
              className="relative inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/60 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All industries
            </Link>
            <div className="relative mt-8 max-w-3xl">
              <span className="grid h-12 w-12 place-items-center rounded-lg border border-white/15 bg-[#122f53]">
                <Icon className="h-6 w-6 text-white" />
              </span>
              <p className="eyebrow-dark mt-6 text-xs tracking-[0.25em] text-[#a79d96]">
                Sector {industry.num} · Industry Solutions
              </p>
              <h1 className="mt-3 text-3xl sm:text-5xl md:text-6xl font-normal text-white tracking-tight">
                {industry.name}
              </h1>
              <p className="mt-6 text-base sm:text-lg text-white/75 leading-relaxed font-light">
                {industry.description} {industry.overview}
              </p>
              <button
                onClick={() => openContactModal(industry.buttonLabel)}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-xs font-semibold uppercase tracking-wider text-[#002147] transition-colors hover:bg-[#f3f1ee]"
              >
                {industry.buttonLabel}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* Sector Challenges & Key Capabilities (Off-white section) */}
        <section className="bg-[#f3f1ee] py-24 sm:py-32 border-b border-[#dcd8d3]">
          <div className="mx-auto grid max-w-[1140px] gap-12 px-6 lg:px-8 lg:grid-cols-[1fr_1.15fr]">
            <div>
              <p className="eyebrow text-xs">Sector Landscape</p>
              <h2 className="mt-3 text-2xl sm:text-4xl font-normal text-[#002147] tracking-tight">
                ADDRESSED{" "}
                <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">
                  CHALLENGES
                </span>{" "}
                & PRIORITIES.
              </h2>
              <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#5c6f84]">
                {industry.challenges}
              </p>
            </div>
            <div className="rounded-lg border border-[#dcd8d3] bg-white p-7 sm:p-9 shadow-sm">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-[#002147]" />
                <h3 className="text-lg font-medium text-[#002147]">Key Focus Areas & Capabilities</h3>
              </div>
              <ul className="mt-6 space-y-3.5">
                {industry.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-xs sm:text-sm leading-relaxed text-[#5c6f84]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#002147]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Expected Outcomes (Dark Oxford Blue section) */}
        <section className="bg-[#002147] text-white py-24 sm:py-32 border-b border-white/10">
          <div className="mx-auto max-w-[1140px] px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="eyebrow-dark text-xs">Operational Impact</p>
              <h2 className="mt-3 text-2xl sm:text-4xl font-normal text-white tracking-tight">
                MEASURABLE{" "}
                <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">
                  OUTCOMES
                </span>{" "}
                FOR YOUR SECTOR
              </h2>
              <p className="mt-4 text-sm text-white/70 leading-relaxed font-light">
                Every engagement is adapted to sector-specific regulations, operational priorities,
                and resilience objectives.
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {industry.outcomes.map((outcome, index) => (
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

        {/* Explore Other Industries (Off-white section) */}
        <section className="bg-[#f3f1ee] py-24 sm:py-32 border-b border-[#dcd8d3]">
          <div className="mx-auto max-w-[1140px] px-6 lg:px-8">
            <p className="eyebrow text-xs">Explore more</p>
            <h2 className="mt-3 text-2xl sm:text-4xl font-normal text-[#002147] tracking-tight">
              OTHER{" "}
              <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">
                INDUSTRIES
              </span>{" "}
              WE SERVE
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedIndustries.map((related) => (
                <Link
                  key={related.slug}
                  to="/industries/$slug"
                  params={{ slug: related.slug }}
                  className="group rounded-lg border border-[#dcd8d3] bg-white p-7 transition-colors hover:border-[#002147]/50"
                >
                  <div className="flex items-center justify-between">
                    <related.icon className="h-5 w-5 text-[#002147]" />
                    <ArrowRight className="h-4 w-4 text-[#a79d96] transition-transform group-hover:translate-x-1 group-hover:text-[#002147]" />
                  </div>
                  <h3 className="mt-5 text-base font-medium text-[#002147]">{related.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5c6f84]">
                    {related.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Consultation CTA */}
        <section className="bg-[#002147] text-white py-24 sm:py-32">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <p className="eyebrow-dark text-xs tracking-[0.25em] text-[#a79d96]">
              Take the next step
            </p>
            <h2 className="mt-4 text-3xl sm:text-5xl font-normal text-white tracking-tight">
              Partner with QuadrinoMAX for{" "}
              <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">
                {industry.name}
              </span>
              .
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base text-white/70 leading-relaxed font-light">
              Discuss your sector requirements, compliance priorities, and research goals with our
              advisory team.
            </p>
            <button
              onClick={() => openContactModal(industry.buttonLabel)}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-xs font-semibold uppercase tracking-wider text-[#002147] transition-colors hover:bg-[#f3f1ee]"
            >
              {industry.buttonLabel}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
