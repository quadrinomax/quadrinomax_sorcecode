import { ArrowRight } from "lucide-react";
import { useContactModal } from "@/components/site/ContactModal";
import { Count, Reveal, wrap } from "../shared";

export function About() {
  const values = [
    [
      "Integrity and Trust",
      "We uphold honesty, accountability, confidentiality, and professional ethics in every engagement.",
    ],
    [
      "Innovation and Research",
      "We pursue scientific inquiry, emerging technologies, and continuous research to develop effective, future-ready solutions.",
    ],
    [
      "Technical Excellence",
      "We emphasize sound methodologies, technical precision, quality assurance, and measurable outcomes.",
    ],
    [
      "Ethical and Responsible Technology",
      "We promote lawful, transparent, and responsible technology practices, particularly in security-sensitive applications.",
    ],
    [
      "Collaboration and Partnership",
      "We build productive relationships with law enforcement, industry, academia, and research institutions.",
    ],
    [
      "Security and Resilience",
      "We prioritize digital asset protection, responsible information handling, and stronger organizational security.",
    ],
  ];
  const { openContactModal } = useContactModal();

  return (
    <section id="company" className="bg-[#f3f1ee] py-24 sm:py-32 border-b border-[#dcd8d3]">
      <div className={wrap}>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_18rem]">
          <Reveal>
            <p className="eyebrow">Company</p>
            <h2 className="mt-3 max-w-3xl text-3xl sm:text-4xl font-normal text-[#002147] tracking-tight">
              Building Trust Through Technology, Research, and Innovation
            </h2>
            <p className="mt-6 max-w-4xl text-sm sm:text-base leading-relaxed text-[#5c6f84]">
              QuadrinoMAX is a technology-driven organization focused on law enforcement
              technologies, cybersecurity, research and development, and strategic consultancy. We
              combine technical expertise, scientific research, and practical problem-solving to
              address complex security challenges for law enforcement agencies, government
              institutions, enterprises, and research organizations.
            </p>
            <p className="mt-4 max-w-4xl text-sm sm:text-base leading-relaxed text-[#5c6f84]">
              We bridge technological innovation and real-world application through advanced
              technology development and evaluation, evidence-informed methodologies, and tailored
              consultancy. We are committed to responsible innovation, professional integrity, and
              the ethical application of technology.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <img
              src="/document-images/quadrinomax-brand.png"
              alt="QuadrinoMAX research, development, consultancy, and services"
              loading="lazy"
              decoding="async"
              className="mx-auto w-full max-w-xs rounded-lg border border-[#dcd8d3] shadow-sm"
            />
          </Reveal>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <Reveal delay={80} className="h-full">
            <article className="h-full rounded-lg border border-[#dcd8d3] bg-white p-7 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-9">
              <h3 className="text-lg font-semibold text-[#002147]">Our Mission</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5c6f84]">
                To empower law enforcement agencies, government institutions, and organizations
                through innovative technology solutions, advanced research and development, expert
                consultancy, and comprehensive cybersecurity services. We aim to strengthen security
                capabilities, advance investigative technologies, mitigate cyber risks, and
                translate scientific knowledge into practical solutions.
              </p>
            </article>
          </Reveal>
          <Reveal delay={160} className="h-full">
            <article className="h-full rounded-lg border border-[#dcd8d3] bg-white p-7 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-9">
              <h3 className="text-lg font-semibold text-[#002147]">Our Vision</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5c6f84]">
                To become a trusted technology and research partner advancing law enforcement
                capabilities, cybersecurity resilience, and security-focused innovation. We aspire
                to contribute to a safer digital and physical environment through pioneering
                research, responsible technology development, and strategic expertise.
              </p>
            </article>
          </Reveal>
        </div>
        <div className="mt-14">
          <Reveal>
            <p className="eyebrow">What guides us</p>
            <h3 className="mt-2 text-2xl font-semibold text-[#002147]">
              Six principles. One responsible approach.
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
            <p className="eyebrow">Leadership</p>
            <h3 className="mt-2 text-2xl font-semibold text-[#002147]">
              The people guiding our work
            </h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#5c6f84]">
              QuadrinoMAX is guided by a commitment to technical excellence, research-led
              innovation, and responsible security practices. Leadership brings together expertise
              in technology, cybersecurity, law enforcement applications, research, and consultancy.
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  name: "Mr. Dharmesh Navnitlal Vandra",
                  image: "/person_photos/Dharmesh.jpeg",
                },
                { name: "Mr. Krutal Harshadbhai Shah", image: "/person_photos/Krutal.jpeg" },
                { name: "Mr. Nitin Pravinchandra Jain", image: "/person_photos/Nitin.jpeg" },
                { name: "Mr. Vinay Aseri", image: "/person_photos/Vinay.jpeg" },
              ].map(({ name, image }) => (
                <li key={name} className="overflow-hidden rounded-md border border-[#dcd8d3]">
                  <img
                    src={image}
                    alt={name}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                  <p className="px-3 py-3 text-sm font-medium text-[#002147]">{name}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <article id="careers" className="rounded-lg bg-[#002147] p-7 text-white sm:p-9">
            <h3 className="text-lg font-semibold">Careers — Innovate with Purpose</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              We welcome professionals, researchers, and technology specialists passionate about
              cybersecurity, law enforcement technologies, research and development, and emerging
              innovation.
            </p>
            <button
              onClick={() => openContactModal("Career opportunities")}
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white"
            >
              Explore career opportunities <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </article>
          <article id="partnerships" className="rounded-lg bg-[#002147] p-7 text-white sm:p-9">
            <h3 className="text-lg font-semibold">Partnerships — Advancing Security Together</h3>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              We seek collaboration with law enforcement agencies, government organizations,
              academic institutions, research laboratories, and technology enterprises to advance
              research and address evolving security challenges.
            </p>
            <button
              onClick={() => openContactModal("Partnership opportunities")}
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white"
            >
              Explore partnership opportunities <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}

