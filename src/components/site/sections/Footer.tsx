import { ExternalLink, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useLanguage } from "@/lib/i18n";
import { wrap } from "../shared";

export function Footer() {
  const { t } = useLanguage();

  const exploreLinks: [string, string][] = [
    [t("footer.solutions") || "Solutions", "/#solutions"],
    [t("footer.industries") || "Industries", "/#industries"],
    [t("footer.expertise") || "Expertise", "/#expertise"],
    [t("footer.training") || "Training & Development", "/#training"],
    [t("footer.insights") || "Insights", "/#insights"],
  ];

  const companyLinks: [string, string][] = [
    [t("footer.about") || "About QuadrinoMAX", "/#company"],
    ["Leadership", "/#leadership"],
    ["Careers", "/careers"],
    [t("footer.how") || "How We Work", "/#how-we-work"],
    [t("footer.questions") || "Common Questions", "/#faq"],
    [t("footer.startProject") || "Start a Project", "/#contact"],
  ];

  return (
    <footer className="bg-[#001733] text-white border-t border-white/10">
      <div className={`${wrap} py-16 sm:py-20`}>
        {/* Main Footer Grid */}
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Column 1: Brand & Overview (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <a href="/#top" className="inline-flex">
                <img
                  src="/main-logo.png"
                  alt="QuadrinoMAX"
                  className="h-20 w-auto rounded object-contain sm:h-24"
                />
              </a>
              <p className="mt-5 max-w-sm text-xs sm:text-sm leading-relaxed text-white/70 font-light">
                Technology, applied scientific research, digital forensics, and cybersecurity engineering
                for mission-critical resilience and a safer digital future.
              </p>
            </div>

            <div className="mt-8 space-y-2.5 text-xs text-white/75">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#a79d96] shrink-0" />
                <a
                  href="mailto:security@quadrinomax.com"
                  className="hover:text-white transition-colors"
                >
                  security@quadrinomax.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#a79d96] shrink-0" />
                <a
                  href="mailto:contact@quadrinomax.com"
                  className="hover:text-white transition-colors"
                >
                  contact@quadrinomax.com
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-white/60">
                <Clock className="h-4 w-4 text-[#a79d96] shrink-0" />
                <span>Mon – Fri: 09:30 AM – 06:30 PM IST</span>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation Links (4 cols: 2 + 2) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-6 sm:gap-8">
            {/* Explore Links */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#a79d96]">
                {t("footer.explore") || "Explore"}
              </p>
              <ul className="mt-4 space-y-2.5 text-xs text-white/70">
                {exploreLinks.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="hover:text-white transition-colors inline-flex items-center gap-1 group">
                      <span>{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#a79d96]">
                {t("footer.company") || "Company"}
              </p>
              <ul className="mt-4 space-y-2.5 text-xs text-white/70">
                {companyLinks.map(([label, href]) => (
                  <li key={label}>
                    {href.startsWith("/") && !href.startsWith("/#") ? (
                      <Link to={href} className="hover:text-white transition-colors">
                        {label}
                      </Link>
                    ) : (
                      <a href={href} className="hover:text-white transition-colors">
                        {label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 3: Corporate Office & Location Map (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#a79d96]">
                Corporate Location
              </p>
              <div className="mt-4 flex items-start gap-2.5 text-xs leading-relaxed text-white/80">
                <MapPin className="h-4 w-4 text-[#a79d96] mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-white">Quadrino Max Private Limited</p>
                  <p className="mt-0.5 text-white/70">
                    A/615, Sanskrit Galleria, Near Subhash Chowk,
                    <br />
                    Memnagar, Ahmedabad, Gujarat, India – 380052
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Embedded Google Map */}
            <div className="mt-5 overflow-hidden rounded-lg border border-white/15 bg-[#002147] shadow-inner">
              <iframe
                title="QuadrinoMAX Location - Sanskrit Galleria, Ahmedabad"
                src="https://maps.google.com/maps?q=Sanskrit+Galleria,+Near+Subhash+Chowk,+Memnagar,+Ahmedabad,+Gujarat+380052&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="h-36 w-full border-0 filter contrast-105 opacity-90 transition-opacity hover:opacity-100"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="flex items-center justify-between bg-[#001f42] px-3.5 py-2 text-[11px] text-white/70">
                <span>Ahmedabad, Gujarat, India</span>
                <a
                  href="https://maps.google.com/?q=Sanskrit+Galleria,+Near+Subhash+Chowk,+Memnagar,+Ahmedabad,+Gujarat+380052"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#a79d96] hover:text-white transition-colors"
                >
                  Open in Maps <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col sm:flex-row items-center justify-between border-t border-white/10 pt-6 text-xs text-white/50 gap-4">
          <p>© {new Date().getFullYear()} QuadrinoMAX. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6 text-xs text-white/60">
            <Link to="/careers" className="hover:text-white transition-colors">
              Careers
            </Link>
            <a href="/#company" className="hover:text-white transition-colors">
              About
            </a>
            <a href="/#contact" className="hover:text-white transition-colors">
              Contact
            </a>
            <span className="text-white/30">|</span>
            <span className="text-white/40">Technology · Research · Security</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
