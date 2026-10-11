import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from "lucide-react";
import { Footer, Nav } from "@/components/site/Sections";
import { useContactModal } from "@/components/site/ContactModal";
import { securitySolutions } from "@/lib/solutions";

export const Route = createFileRoute("/solutions/$slug")({
  head: ({ params }) => {
    const solution = securitySolutions.find((item) => item.slug === params.slug);
    return {
      meta: [
        {
          title: solution
            ? `${solution.title} — Quadrinomax Security`
            : "Security Solutions — Quadrinomax Security",
        },
        {
          name: "description",
          content: solution?.description ?? "Explore Quadrinomax Security services.",
        },
      ],
    };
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
      <main className="pt-16">
        <section className="relative overflow-hidden py-20 md:py-28">
          <div className="absolute inset-0 grid-bg" />
          <div className="absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
          <div className="mx-auto max-w-7xl px-6">
            <Link
              to="/#solutions"
              className="relative inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              All solutions
            </Link>
            <div className="relative mt-12 max-w-4xl">
              <span className="grid h-14 w-14 place-items-center rounded-2xl border border-primary/30 bg-primary/10">
                <Icon className="h-7 w-7 text-primary" />
              </span>
              <p className="eyebrow mt-8">Quadrinomax Security solutions</p>
              <h1 className="mt-4 text-4xl font-semibold md:text-6xl">{solution.title}</h1>
              <p className="mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
                {solution.description} {solution.overview}
              </p>
              <p className="mt-6 font-mono text-sm text-cyan">{solution.tags}</p>
              <button
                onClick={() => openContactModal(`${solution.title} Assessment`)}
                className="mt-9 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-all hover:shadow-glow"
              >
                Discuss your security needs
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-surface/50 py-20 md:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="eyebrow">The challenge</p>
              <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
                Understand the risk. Focus on what matters.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                {solution.challenges}
              </p>
            </div>
            <div className="panel p-7 md:p-9">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-cyan" />
                <h2 className="text-xl font-semibold">What this service covers</h2>
              </div>
              <ul className="mt-6 space-y-4">
                {solution.capabilities.map((capability) => (
                  <li key={capability} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                    {capability}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-2xl">
              <p className="eyebrow">What good looks like</p>
              <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
                Practical progress your teams can build on.
              </h2>
              <p className="mt-5 text-muted-foreground">
                Engagement scope is tailored to your environment, risk priorities, and existing controls. Typical goals include:
              </p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {solution.outcomes.map((outcome, index) => (
                <div key={outcome} className="panel p-6">
                  <span className="font-mono text-sm text-cyan">0{index + 1}</span>
                  <p className="mt-5 leading-relaxed text-foreground">{outcome}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-surface/50 py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <p className="eyebrow">Explore more</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-4xl">Connected security disciplines.</h2>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedSolutions.map((related) => (
                <Link
                  key={related.slug}
                  to="/solutions/$slug"
                  params={{ slug: related.slug }}
                  className="group rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/60"
                >
                  <div className="flex items-center justify-between">
                    <related.icon className="h-6 w-6 text-primary" />
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-cyan" />
                  </div>
                  <h3 className="mt-5 font-semibold">{related.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {related.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-24">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <p className="eyebrow">Take the next step</p>
            <h2 className="mt-4 text-3xl font-semibold md:text-5xl">
              Start with your security priorities.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
              Discuss your current environment, the risks you want to address, and a practical path forward with our team.
            </p>
            <button
              onClick={() => openContactModal(`${solution.title} Assessment`)}
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-all hover:shadow-glow"
            >
              Request a consultation
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
