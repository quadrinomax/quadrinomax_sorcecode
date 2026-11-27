import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useContactModal } from "@/components/site/ContactModal";
import { useLanguage } from "@/lib/i18n";
import { Count, Reveal, wrap } from "../shared";

export function About() {
  const { t } = useLanguage();
  const values = [
    [
      "Integrity & Confidentiality",
      "We uphold absolute discretion, accountability, and the highest professional ethics in every mission and client engagement.",
    ],
    [
      "Applied Research",
      "We pursue rigorous scientific inquiry and emerging technologies to engineer proactive, future-ready security capabilities.",
    ],
    [
      "Technical Precision",
      "We apply validated methodologies, zero-trust principles, and quantifiable benchmarks to ensure measurable defensive excellence.",
    ],
    [
      "Ethical Stewardship",
      "We promote lawful, responsible, and transparent technology practices tailored specifically for mission-critical ecosystems.",
    ],
    [
      "Strategic Collaboration",
      "We build trusted, productive alliances with law enforcement, government bodies, academic institutions, and industry pioneers.",
    ],
    [
      "Operational Resilience",
      "We architect robust, adaptive defense-in-depth solutions designed to protect vital digital assets and maintain business continuity.",
    ],
  ];
  const { openContactModal } = useContactModal();

  return (
    <section id="company" className="bg-[#f3f1ee] py-24 sm:py-32 border-b border-[#dcd8d3]">
      <div className={wrap}>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_18rem]">
          <Reveal>
            <p className="eyebrow">{t("about.company")}</p>
            <h2 className="mt-3 max-w-3xl text-3xl sm:text-4xl font-normal text-[#002147] tracking-tight">
              {t("about.title")}
            </h2>
            <p className="mt-6 max-w-4xl text-sm sm:text-base leading-relaxed text-[#5c6f84] text-pretty">
              {t("about.copy1")}
            </p>
            <p className="mt-4 max-w-4xl text-sm sm:text-base leading-relaxed text-[#5c6f84] text-pretty">
              {t("about.copy2")}
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="mx-auto flex w-full max-w-xs items-center justify-center rounded-lg border border-[#dcd8d3] bg-[#002147] p-6 shadow-sm">
              <img
                src="/main-logo.png"
                alt="QuadrinoMAX Security"
                loading="lazy"
                decoding="async"
                className="h-auto w-full max-w-[200px] object-contain"
              />
            </div>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Reveal delay={80} className="h-full">
            <article className="h-full rounded-lg border border-[#dcd8d3] bg-white p-7 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-9">
              <h3 className="text-lg font-semibold text-[#002147]">{t("about.mission")}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5c6f84] text-pretty">
                To safeguard critical systems and empower investigative and security agencies
                through pioneering research, robust digital forensics, and specialized technical
                consultancy—translating advanced scientific knowledge into dependable defense
                solutions.
              </p>
            </article>
          </Reveal>
          <Reveal delay={160} className="h-full">
            <article className="h-full rounded-lg border border-[#dcd8d3] bg-white p-7 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-9">
              <h3 className="text-lg font-semibold text-[#002147]">{t("about.vision")}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5c6f84] text-pretty">
                To be a premier global authority in applied security science, fostering a safer and
                more resilient digital landscape through ethical innovation, proactive defense
                methodologies, and enduring institutional partnerships.
              </p>
            </article>
          </Reveal>
        </div>
        <div className="mt-14">
          <Reveal>
            <p className="eyebrow">{t("about.guides")}</p>
            <h3 className="mt-2 text-2xl font-semibold text-[#002147]">
              {t("about.principles")}
            </h3>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {values.map(([title, description], index) => (
              <Reveal key={title} delay={Math.min(index * 60, 300)} className="h-full">
                <article className="group h-full rounded-lg border border-[#dcd8d3] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#002147]/40 hover:shadow-lg">
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="text-sm font-semibold text-[#002147]">{title}</h4>
                    <span className="font-mono text-xs text-[#a79d96]">0{index + 1}</span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#5c6f84]">{description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="mt-14 overflow-hidden rounded-lg bg-[#06111f] text-white">
          <div className="grid divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {[
              [6, "Core values"],
              [7, "Training pathways"],
              [4, "Framework principles"],
            ].map(([value, label]) => (
              <div key={label} className="px-6 py-7 text-center sm:py-9">
                <p className="font-display text-4xl font-medium tracking-tight text-white sm:text-5xl">
                  <Count to={Number(value)} />
                </p>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
        <div
          id="leadership"
          className="mt-14 rounded-lg border border-[#dcd8d3] bg-white p-7 sm:p-9"
        >
          <Reveal>
            <p className="eyebrow">{t("about.leadership")}</p>
            <h3 className="mt-2 text-2xl font-semibold text-[#002147]">
              {t("about.people")}
            </h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#5c6f84] text-pretty">
              QuadrinoMAX is guided by leaders with deep expertise in defensive cyber operations,
              digital forensics, law enforcement technologies, and enterprise governance—steering
              our mission with technical precision, strategic foresight, and unwavering integrity.
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  name: "Mr. Dharmesh Navnitlal Vandra",
                  designation: "Director, Management & Strategic Planning",
                  image: "/person_photos/Dharmesh.jpeg",
                },
                {
                  name: "Mr. Krutal Harshadbhai Shah",
                  designation: "Director, Technical & Administration",
                  image: "/person_photos/Krutal.jpeg",
                },
                {
                  name: "Mr. Nitin Pravinchandra Jain",
                  designation: "Director, Finance & Business Executive",
                  image: "/person_photos/Nitin.jpeg",
                },
                {
                  name: "Mr. Vinay Aseri",
                  designation: "Director, Technical Operations & Research",
                  image: "/person_photos/Vinay.jpeg",
                },
              ].map(({ name, designation, image }) => (
                <li
                  key={name}
                  className="flex flex-col overflow-hidden rounded-md border border-[#dcd8d3] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="aspect-square w-full overflow-hidden bg-[#f3f1ee]">
                    <img
                      src={image}
                      alt={name}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-center p-3.5 text-center">
                    <p className="text-sm font-semibold text-[#002147]">{name}</p>
                    <p className="mt-1 text-xs leading-snug text-[#5c6f84]">{designation}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <div className="mt-12">
          <article
            id="careers"
            className="flex flex-col justify-between gap-6 rounded-lg bg-[#002147] p-8 text-white sm:p-10 md:flex-row md:items-center"
          >
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#a79d96]">
                Careers at QuadrinoMAX
              </span>
              <h3 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
                Careers — Innovate with Purpose
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75 text-pretty">
                Join an elite team of security researchers, forensic analysts, and software engineers
                building mission-critical technologies that safeguard essential systems worldwide.
              </p>
            </div>
            <Link
              to="/careers"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#002147] transition-all hover:bg-[#f3f1ee]"
            >
              Explore Careers Page <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}

