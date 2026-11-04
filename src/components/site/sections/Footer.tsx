import { useLanguage } from "@/lib/i18n";
import { wrap } from "../shared";

export function Footer() {
  const { t } = useLanguage();
  const cols: [string, [string, string][]][] = [
    [
      t("footer.explore"),
      [
        [t("footer.solutions"), "/#solutions"],
        [t("footer.industries"), "/#industries"],
        [t("footer.expertise"), "/#expertise"],
        [t("footer.training"), "/#training"],
        [t("footer.insights"), "/#insights"],
      ],
    ],
    [
      t("footer.company"),
      [
        [t("footer.about"), "/#company"],
        [t("footer.how"), "/#how-we-work"],
        [t("footer.questions"), "/#faq"],
        [t("footer.startProject"), "/#contact"],
      ],
    ],
  ];
  return (
    <footer className="bg-[#002147] text-white py-16">
      <div className={`${wrap} grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]`}>
        <div>
          <a href="/#top" className="inline-flex">
            <img src="/main-logo.png" alt="QuadrinoMAX" className="h-20 w-auto rounded sm:h-24" />
          </a>
          <p className="mt-4 max-w-xs text-xs text-white/60 leading-relaxed">
            Technology, research, and security for a safer and more resilient digital future.
          </p>
          <a
            className="mt-4 inline-block text-xs text-white/60 hover:text-white"
            href="mailto:security@quadrinomax.com"
          >
            {t("footer.contact")}
          </a>
        </div>
        {cols.map(([heading, links]) => (
          <div key={heading}>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#a79d96]">
              {heading}
            </p>
            <ul className="mt-4 space-y-2 text-xs text-white/60">
              {links.map(([label, href]) => (
                <li key={label}>
                  <a href={href} className="hover:text-white transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div
        className={`${wrap} mt-12 flex flex-col sm:flex-row items-center justify-between border-t border-white/10 pt-6 text-xs text-white/50 gap-4`}
      >
        <span>Copyright {new Date().getFullYear()} QuadrinoMAX. All rights reserved.</span>
      </div>
    </footer>
  );
}

