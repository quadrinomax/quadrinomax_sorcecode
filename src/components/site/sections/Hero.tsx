import { ArrowRight } from "lucide-react";
import { useContactModal } from "@/components/site/ContactModal";
import { wrap } from "../shared";

export function Hero() {
  const { openContactModal } = useContactModal();

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden border-b border-white/10 bg-[#06111f] pb-16 pt-24 text-white sm:pb-20 sm:pt-28"
    >
      <video
        className="hero-image absolute inset-0 -z-20 h-full w-full object-cover"
        src="/hero-video.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(270deg,rgba(3,10,19,0.94)_0%,rgba(3,10,19,0.78)_44%,rgba(3,10,19,0.22)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(3,10,19,0.52),transparent_55%)]" />
      <div className={`${wrap} relative z-10`}>
        <div className="ml-auto max-w-2xl text-right">
          <p className="hero-enter eyebrow-dark text-xs tracking-[0.2em] text-white/75 sm:text-sm sm:tracking-[0.25em]">
            QuadrinoMAX <span className="mx-2 text-white/40">/</span> Research · Innovate · Secure
          </p>
          <h1 className="hero-enter hero-enter-delay-1 mt-6 text-[clamp(2.75rem,5.5vw,5rem)] font-normal leading-[0.98] tracking-tight text-white sm:mt-7">
            Technology that moves <span className="font-semibold">research into impact.</span>
          </h1>
          <p className="hero-enter hero-enter-delay-2 ml-auto mt-6 max-w-xl text-sm leading-relaxed text-white/75 sm:mt-7 sm:text-base lg:text-lg">
            We bring cybersecurity, digital forensics, artificial intelligence, research, and
            technology consultancy together to solve complex real-world challenges.
          </p>
          <div className="hero-enter hero-enter-delay-3 mt-7 flex flex-wrap justify-end gap-4 sm:mt-8">
            <a
              href="#solutions"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#002147] transition-colors hover:bg-[#f3f1ee]"
            >
              Explore Solutions{" "}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </a>
            <button
              onClick={() => openContactModal("Technology and security consultation")}
              className="inline-flex items-center gap-2 rounded-full border border-white/50 px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-white hover:bg-white/10"
            >
              Start a Project
            </button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/60 md:flex">
        <span className="h-px w-10 bg-white/50" /> Scroll to explore
      </div>
    </section>
  );
}

