import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronRight } from "lucide-react";
import { industriesData } from "@/lib/industries";
import { Reveal, SectionHead, wrap } from "../shared";

export function Industries() {
  const [a, setA] = useState(0);
  const active = industriesData[a]!;
  const ActiveIcon = active.icon;

  return (
    <section id="industries" className="bg-[#f3f1ee] py-24 sm:py-32 border-b border-[#dcd8d3]">
      <div className={wrap}>
        <SectionHead
          eyebrow="Industries"
          title={
            <>
              Industry-Focused Expertise.{" "}
              <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">
                Real-World Challenges.
              </span>
            </>
          }
          sub="Every industry faces distinct challenges involving digital trust, operational resilience, data protection, and emerging technology. We adapt our services to sector-specific requirements, regulatory considerations, and operational priorities."
        />

        <Reveal delay={100} className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          {/* Left: Vertical Sector Selector */}
          <div className="flex flex-col gap-2.5">
            {industriesData.map((item, i) => {
              const isSelected = a === i;
              const ItemIcon = item.icon;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => setA(i)}
                  aria-pressed={isSelected}
                  className={`group flex items-center justify-between gap-4 rounded-xl border px-5 py-4 text-left transition-all duration-200 ${
                    isSelected
                      ? "border-[#002147] bg-[#002147] text-white shadow-md"
                      : "border-[#dcd8d3] bg-white text-[#002147] hover:border-[#002147]/40 hover:bg-white/80"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isSelected
                          ? "bg-white/15 text-white"
                          : "bg-[#e8eef6] text-[#002147] group-hover:bg-[#002147]/10"
                      }`}
                    >
                      <ItemIcon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`block font-mono text-[10px] font-semibold uppercase tracking-widest ${
                          isSelected ? "text-[#a79d96]" : "text-[#a79d96]"
                        }`}
                      >
                        {item.num}
                      </span>
                      <span className="block truncate text-sm font-semibold">{item.name}</span>
                    </div>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isSelected
                        ? "translate-x-0.5 text-white"
                        : "text-[#a79d96] group-hover:translate-x-0.5 group-hover:text-[#002147]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Active Sector Spotlight Card */}
          <div
            key={active.slug}
            className="flex flex-col justify-between rounded-2xl border border-[#dcd8d3] bg-white p-8 shadow-sm sm:p-10 animate-reveal"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8eef6] text-[#002147]">
                  <ActiveIcon className="h-6 w-6" />
                </span>
                <span className="rounded-full bg-[#f3f1ee] px-3.5 py-1 font-mono text-xs font-semibold text-[#5c6f84]">
                  {active.num} / 0{industriesData.length}
                </span>
              </div>

              <h3 className="mt-7 text-2xl font-semibold tracking-tight text-[#002147] sm:text-3xl">
                {active.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5c6f84] sm:text-base">
                {active.description}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#5c6f84]/90">{active.overview}</p>

              {/* Compact Focus Preview Chips */}
              <div className="mt-7 border-t border-[#dcd8d3]/70 pt-6">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#a79d96]">
                  Key Focus Areas
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {active.points.slice(0, 3).map((pt) => (
                    <span
                      key={pt}
                      className="rounded-full border border-[#dcd8d3] bg-[#f8f7f5] px-3 py-1 text-xs font-medium text-[#002147]"
                    >
                      {pt}
                    </span>
                  ))}
                  {active.points.length > 3 && (
                    <span className="rounded-full bg-[#e8eef6] px-3 py-1 text-xs font-semibold text-[#002147]">
                      +{active.points.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#dcd8d3]/70 flex items-center justify-between gap-4">
              <Link
                to="/industries/$slug"
                params={{ slug: active.slug }}
                className="group inline-flex items-center gap-2 rounded-full bg-[#002147] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:bg-[#122f53]"
              >
                {active.buttonLabel}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
