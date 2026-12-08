import { ArrowRight } from "lucide-react";
import { useContactModal } from "@/components/site/ContactModal";
import { useLanguage } from "@/lib/i18n";
import { Reveal, wrap } from "../shared";

export function CTA() {
  const { openContactModal } = useContactModal();
  const { t } = useLanguage();

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#002147] text-white py-28 sm:py-36 border-b border-white/10"
    >
      <div className="absolute inset-0 grid-bg-dark opacity-20" />
      <Reveal className={`${wrap} relative text-center max-w-3xl mx-auto`}>
        <p className="eyebrow-dark text-xs tracking-[0.25em] text-[#a79d96]">
          {t("about.cta")}
        </p>
        <h2 className="mt-6 text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight text-white">
          {t("about.ctaTitle")}
        </h2>
        <p className="mt-6 max-w-lg mx-auto text-sm sm:text-base text-white/70 leading-relaxed font-light">
          {t("about.ctaCopy")}
        </p>
        <button
          onClick={() => openContactModal("Start a project")}
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#002147] transition-colors hover:bg-[#f3f1ee]"
        >
          {t("about.button")} <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </Reveal>
    </section>
  );
}

