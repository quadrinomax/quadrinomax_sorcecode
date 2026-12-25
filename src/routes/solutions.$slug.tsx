import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from "lucide-react";
import { Footer, Nav } from "@/components/site/Sections";
import { useContactModal } from "@/components/site/ContactModal";
import { breadcrumbJsonLd, buildPageHead, serviceJsonLd } from "@/lib/seo";
import { securitySolutions } from "@/lib/solutions";

export const Route = createFileRoute("/solutions/$slug")({
  head: ({ params }) => {
    const solution = securitySolutions.find((item) => item.slug === params.slug);
    if (!solution) {
      return buildPageHead({
        title: "Security Solutions — QuadrinoMAX Security",
        description: "Explore QuadrinoMAX Security services.",
        path: `/solutions/${params.slug}`,
        noIndex: true,
      });
    }
    const path = `/solutions/${solution.slug}`;
    return buildPageHead({
      title: `${solution.title} — QuadrinoMAX Security`,
      description: `${solution.description} ${solution.overview}`,
      path,
      keywords: [solution.title, ...solution.capabilities, "QuadrinoMAX"],
      jsonLd: [
        serviceJsonLd({
          name: solution.title,
          description: solution.description,
          path,
          category: "Cybersecurity & Technology Solutions",
        }),
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/#solutions" },
          { name: solution.title, path },
        ]),
      ],
    });
  },
  component: SolutionPage,
});

function SolutionPage() {
  const { slug } = Route.useParams();
  const solution = securitySolutions.find((item) => item.slug === slug);
  const { openContactModal } = useContactModal();

  if (!solution) {
    throw notFound();
  }

  const Icon = solution.icon;
  const relatedSolutions = securitySolutions.filter((item) => item.slug !== solution.slug);

  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        {/* Solution Hero (Oxford Blue Dark Section) */}
        <section className="relative overflow-hidden bg-[#002147] pt-32 pb-24 sm:pt-40 sm:pb-32 text-white border-b border-white/10">
          <div className="absolute inset-0 grid-bg-dark opacity-20 pointer-events-none" />
          <div className="mx-auto max-w-[1140px] px-6 lg:px-8">
            <Link
              to="/"
              hash="solutions"
              className="relative inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/60 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All solutions
            </Link>
            <div className="relative mt-8 max-w-3xl">
              <span className="grid h-12 w-12 place-items-center rounded-lg border border-white/15 bg-[#122f53]">
                <Icon className="h-6 w-6 text-white" />
              </span>
              <p className="eyebrow-dark mt-6 text-xs tracking-[0.25em] text-[#a79d96]">Quadrinomax Security solutions</p>
              <h1 className="mt-3 text-3xl sm:text-5xl md:text-6xl font-normal text-white tracking-tight">{solution.title}</h1>
              <p className="mt-6 text-base sm:text-lg text-white/70 leading-relaxed font-light">
                {solution.description} {solution.overview}
              </p>
              <p className="mt-6 font-mono text-xs text-[#a79d96]">{solution.tags}</p>
              <button
                onClick={() => openContactModal(`${solution.title} Assessment`)}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-xs font-semibold uppercase tracking-wider text-[#002147] transition-colors hover:bg-[#f3f1ee]"
              >
                Discuss your security needs
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* The Challenge (Off-white section) */}
        <section className="bg-[#f3f1ee] py-24 sm:py-32 border-b border-[#dcd8d3]">
          <div className="mx-auto grid max-w-[1140px] gap-12 px-6 lg:px-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="eyebrow text-xs">The challenge</p>
              <h2 className="mt-3 text-2xl sm:text-4xl font-normal text-[#002147] tracking-tight">
                UNDERSTAND THE <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">RISK</span>. FOCUS ON WHAT MATTERS.
              </h2>
              <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#5c6f84]">
                {solution.challenges}
              </p>
            </div>
            <div className="rounded-lg border border-[#dcd8d3] bg-white p-7 sm:p-9 shadow-sm">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-[#002147]" />
                <h3 className="text-lg font-normal text-[#002147]">What this service covers</h3>
              </div>
              <ul className="mt-6 space-y-3.5">
                {solution.capabilities.map((capability) => (
                  <li key={capability} className="flex gap-3 text-xs sm:text-sm leading-relaxed text-[#5c6f84]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#002147]" />
                    {capability}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* What good looks like (Dark Oxford Blue section) */}
        <section className="bg-[#002147] text-white py-24 sm:py-32 border-b border-white/10">
          <div className="mx-auto max-w-[1140px] px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="eyebrow-dark text-xs">What good looks like</p>
              <h2 className="mt-3 text-2xl sm:text-4xl font-normal text-white tracking-tight">
                PRACTICAL <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">PROGRESS</span> YOUR TEAMS CAN BUILD ON
              </h2>
              <p className="mt-4 text-sm text-white/70 leading-relaxed font-light">
                Engagement scope is tailored to your environment, risk priorities, and existing controls. Typical goals include:
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {solution.outcomes.map((outcome, index) => (
                <div key={outcome} className="rounded-lg border border-white/10 bg-[#122f53] p-7">
                  <span className="font-mono text-xs font-semibold text-[#a79d96]">0{index + 1}</span>
                  <p className="mt-4 text-xs leading-relaxed text-white/80">{outcome}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Explore more (Off-white section) */}
        <section className="bg-[#f3f1ee] py-24 sm:py-32 border-b border-[#dcd8d3]">
          <div className="mx-auto max-w-[1140px] px-6 lg:px-8">
            <p className="eyebrow text-xs">Explore more</p>
            <h2 className="mt-3 text-2xl sm:text-4xl font-normal text-[#002147] tracking-tight">
              CONNECTED <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">SECURITY</span> DISCIPLINES
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedSolutions.map((related) => (
                <Link
                  key={related.slug}
                  to="/solutions/$slug"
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

        {/* Take the next step (Dark Oxford Blue section) */}
        <section className="bg-[#002147] text-white py-24 sm:py-32">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <p className="eyebrow-dark text-xs tracking-[0.25em] text-[#a79d96]">Take the next step</p>
            <h2 className="mt-4 text-3xl sm:text-5xl font-normal text-white tracking-tight">
              Start with your <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">security priorities</span>.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base text-white/70 leading-relaxed font-light">
              Discuss your current environment, the risks you want to address, and a practical path forward with our team.
            </p>
            <button
              onClick={() => openContactModal(`${solution.title} Assessment`)}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-xs font-semibold uppercase tracking-wider text-[#002147] transition-colors hover:bg-[#f3f1ee]"
            >
              Request a consultation
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
