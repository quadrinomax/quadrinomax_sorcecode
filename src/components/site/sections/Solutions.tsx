import { Link } from "@tanstack/react-router";
import { securitySolutions } from "@/lib/solutions";
import { Reveal, wrap } from "../shared";

export function Solutions() {
  return (
    <section id="solutions" className="bg-white py-24 sm:py-32 border-b border-[#dcd8d3]">
      <div className={wrap}>
        {/* Centered Header */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-[#e8eef6] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#002147]">
            Solutions
          </span>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[#002147] sm:text-4xl">
            Technology Solutions for a Secure and Intelligent Digital Future
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#5c6f84] sm:text-base">
            We deliver technology-driven solutions that help organizations strengthen cybersecurity,
            protect digital assets, investigate cyber incidents, and adopt emerging technologies
            responsibly.
          </p>
        </Reveal>

        {/* 3x2 Cards Grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {securitySolutions.map((s, index) => (
            <Reveal key={s.slug} delay={Math.min(index * 60, 300)} className="h-full">
              <article className="flex h-full flex-col justify-between rounded-xl border border-[#e5e7eb] bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#002147]/30 hover:shadow-md">
                <div>
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#e8eef6] text-[#002147]">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 text-lg font-semibold text-[#002147]">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5c6f84]">{s.description}</p>
                </div>

                <div className="mt-7">
                  <Link
                    to="/solutions/$slug"
                    params={{ slug: s.slug }}
                    className="inline-flex items-center justify-center rounded-md border border-[#002147]/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-[#002147] transition-colors hover:bg-[#002147] hover:text-white"
                  >
                    See How It Works
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
