import { useState, useEffect } from "react";
import { useLocation } from "@tanstack/react-router";
import { ChevronDown, ChevronRight, ArrowLeft, Menu, X, Globe, MapPin, Mail } from "lucide-react";
import { useContactModal } from "@/components/site/ContactModal";
import { useLanguage, supportedLanguages } from "@/lib/i18n";
import { wrap } from "../shared";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeFolder, setActiveFolder] = useState<"expertise" | "company" | null>(null);
  const [languageOpen, setLanguageOpen] = useState(false);
  const { openContactModal } = useContactModal();
  const { language, setLanguage, t } = useLanguage();
  const { pathname } = useLocation();
  const isSolid = scrolled || pathname !== "/";

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) setActiveFolder(null);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-all duration-500 ${isSolid ? "border-b border-white/10 shadow-lg backdrop-blur-md bg-[#002147]/95" : "bg-transparent border-b border-white/0"}`}
    >
      {/* Top Contact & Location Bar */}
      <div className="hidden md:block bg-[#00142c] border-b border-white/10 text-[11px] text-white/80">
        <div className={`${wrap} flex h-9 items-center justify-between gap-4`}>
          <a
            href="https://maps.google.com/?q=Sanskrit+Galleria,+Near+Subhash+Chowk,+Memnagar,+Ahmedabad,+Gujarat+380052"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 truncate hover:text-white transition-colors"
          >
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#a79d96]" />
            <span className="truncate">
              A/615, Sanskrit Galleria, Near Subhash Chowk, Memnagar, Ahmedabad, Gujarat 380052, INDIA
            </span>
          </a>
          <div className="flex shrink-0 items-center gap-5">
            <a
              href="mailto:contact@quadrinomax.com"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#a79d96]" />
              <span>contact@quadrinomax.com</span>
            </a>
            <a
              href="mailto:security@quadrinomax.com"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#a79d96]" />
              <span>security@quadrinomax.com</span>
            </a>
          </div>
        </div>
      </div>

      <div className={`${wrap} flex h-20 items-center justify-between`}>
        <a href="/#top" className="flex items-center gap-3">
          <img src="/main-logo.png" alt="Quadrinomax Security" className="h-20 w-auto rounded sm:h-24" />
        </a>
        <nav className="hidden items-center gap-7 text-white/80 lg:flex font-medium">
          <a
            href="/#solutions"
            className="uppercase tracking-wider text-xs font-semibold transition-colors hover:text-white"
          >
            {t("nav.solutions")}
          </a>
          <a
            href="/#industries"
            className="uppercase tracking-wider text-xs font-semibold transition-colors hover:text-white text-white/80"
          >
            {t("nav.industries")}
          </a>
          <div className="group relative py-2">
            <button className="flex items-center gap-1.5 transition-colors hover:text-white uppercase tracking-wider text-xs font-semibold">
              {t("nav.expertise")} {" "}
              <ChevronDown className="h-3 w-3 transition-transform group-hover:rotate-180 text-white/60" />
            </button>
            <div className="invisible absolute -left-4 top-full pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
              <div className="w-64 rounded-lg border border-[#002147]/10 bg-white p-3 text-[#002147] shadow-xl">
                <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#a79d96]">
                  Capabilities
                </div>
                {[
                  ["Core capabilities", "/#expertise"],
                  ["Our approach", "/#approach"],
                ].map(([l, h]) => (
                  <a
                    key={l}
                    href={h}
                    className="block rounded-md px-3 py-2 text-xs font-medium text-[#002147] transition-colors hover:bg-[#f3f1ee]"
                  >
                    {l}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <a
            href="/#training"
            className="uppercase tracking-wider text-xs font-semibold transition-colors hover:text-white text-white/80"
          >
            {t("nav.training")}
          </a>
          <a
            href="/#insights"
            className="uppercase tracking-wider text-xs font-semibold transition-colors hover:text-white text-white/80"
          >
            {t("nav.insights")}
          </a>
          <div className="group relative py-2">
            <button className="flex items-center gap-1.5 transition-colors hover:text-white uppercase tracking-wider text-xs font-semibold">
              {t("nav.company")} {" "}
              <ChevronDown className="h-3 w-3 transition-transform group-hover:rotate-180 text-white/60" />
            </button>
            <div className="invisible absolute -left-4 top-full pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
              <div className="w-56 rounded-lg border border-[#002147]/10 bg-white p-3 text-[#002147] shadow-xl">
                <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-[#a79d96]">
                  About us
                </div>
                {[
                  ["About Us", "/#company"],
                  ["Leadership", "/#leadership"],
                  ["Careers", "/careers"],
                ].map(([l, h]) => (
                  <a
                    key={l}
                    href={h}
                    className="block rounded-md px-3 py-2 text-xs font-medium text-[#002147] transition-colors hover:bg-[#f3f1ee]"
                  >
                    {l}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </nav>
        <div className="flex items-center gap-4">
          <div className="relative hidden xl:block">
            <button
              type="button"
              onClick={() => setLanguageOpen(!languageOpen)}
              aria-expanded={languageOpen}
              className="inline-flex items-center gap-1.5 text-xs text-white/70 transition-colors hover:text-white"
            >
              <Globe className="h-3.5 w-3.5" />
              <span className="font-semibold tracking-wider uppercase">
                {supportedLanguages.find((item) => item.code === language)?.label ?? "EN"}
              </span>
            </button>
            {languageOpen && (
              <div
                role="status"
                className="absolute right-0 top-full mt-3 w-44 rounded-md bg-white p-2 text-xs text-[#002147] shadow-lg"
              >
                {supportedLanguages.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      setLanguage(item.code);
                      setLanguageOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded px-2 py-2 text-left font-medium transition-colors ${
                      language === item.code ? "bg-[#e8eef6] text-[#002147]" : "text-[#002147]/70 hover:bg-[#f3f1ee]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {language === item.code && <span>✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            onClick={() => openContactModal("Start a project")}
            className="hidden rounded-full bg-white px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#002147] transition-colors hover:bg-[#f3f1ee] sm:inline-flex"
          >
            {t("nav.startProject")}
          </button>
          <button
            className="p-1 text-white lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle Navigation"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 top-20 z-50 flex flex-col justify-between bg-[#002147] px-6 py-8 text-white lg:hidden overflow-y-auto">
          {activeFolder === null ? (
            <div className="space-y-1">
              <p className="eyebrow-dark text-xs mb-6">Navigation</p>
              <a
                href="/#solutions"
                onClick={() => setOpen(false)}
                className="flex w-full justify-between border-b border-white/10 py-3.5 text-lg font-normal text-white/90 hover:text-white"
              >
                Solutions
              </a>
              <a
                href="/#industries"
                onClick={() => setOpen(false)}
                className="flex w-full justify-between border-b border-white/10 py-3.5 text-lg font-normal text-white/90 hover:text-white"
              >
                Industries
              </a>
              <button
                onClick={() => setActiveFolder("expertise")}
                className="flex w-full items-center justify-between border-b border-white/10 py-3.5 text-left text-lg font-normal text-white hover:text-[#a79d96]"
              >
                <span>Expertise</span>
                <ChevronRight className="h-4 w-4 text-white/60" />
              </button>
              <a
                href="/#training"
                onClick={() => setOpen(false)}
                className="flex w-full justify-between border-b border-white/10 py-3.5 text-lg font-normal text-white/90 hover:text-white"
              >
                Training &amp; Development
              </a>
              <a
                href="/#insights"
                onClick={() => setOpen(false)}
                className="flex w-full justify-between border-b border-white/10 py-3.5 text-lg font-normal text-white/90 hover:text-white"
              >
                Insights
              </a>
              <button
                onClick={() => setActiveFolder("company")}
                className="flex w-full items-center justify-between border-b border-white/10 py-3.5 text-left text-lg font-normal text-white hover:text-[#a79d96]"
              >
                <span>Company</span>
                <ChevronRight className="h-4 w-4 text-white/60" />
              </button>
            </div>
          ) : activeFolder === "expertise" ? (
            <div className="space-y-4">
              <button
                onClick={() => setActiveFolder(null)}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#a79d96] hover:text-white py-2"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back
              </button>
              <h3 className="text-xl font-semibold border-b border-white/10 pb-3 mt-2">
                Expertise
              </h3>
              {[
                ["Core capabilities", "/#expertise"],
                ["Our approach", "/#approach"],
              ].map(([l, h]) => (
                <a
                  key={l}
                  href={h}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base text-white/80 hover:text-white"
                >
                  {l}
                </a>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              <button
                onClick={() => setActiveFolder(null)}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#a79d96] hover:text-white py-2"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back
              </button>
              <h3 className="text-xl font-semibold border-b border-white/10 pb-3 mt-2">Company</h3>
              {[
                ["About Us", "/#company"],
                ["Leadership", "/#leadership"],
                ["Careers", "/careers"],
              ].map(([l, h]) => (
                <a
                  key={l}
                  href={h}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base text-white/80 hover:text-white"
                >
                  {l}
                </a>
              ))}
            </div>
          )}
          <div className="mt-8 pt-6 border-t border-white/10">
            <button
              onClick={() => {
                setOpen(false);
                openContactModal("Start a project");
              }}
              className="w-full rounded-full bg-white py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-[#002147]"
            >
              Start a Project
            </button>
            <button
              type="button"
              onClick={() => setLanguageOpen(!languageOpen)}
              aria-expanded={languageOpen}
              className="mt-4 flex w-full items-center justify-center gap-2 text-xs text-white/60 hover:text-white"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>Language: English (EN)</span>
            </button>
            {languageOpen && (
              <p role="status" className="mt-2 text-center text-xs text-white/60">
                English is currently available.
              </p>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

