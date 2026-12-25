import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Cpu,
  GraduationCap,
  Microscope,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Footer, Nav } from "@/components/site/Sections";
import { useContactModal } from "@/components/site/ContactModal";
import { breadcrumbJsonLd, buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/careers")({
  head: () =>
    buildPageHead({
      title: "Careers — QuadrinoMAX Security",
      description:
        "Explore career opportunities in cybersecurity, digital forensics, AI research, and technology consulting at QuadrinoMAX.",
      path: "/careers",
      keywords: [
        "QuadrinoMAX careers",
        "cybersecurity jobs",
        "digital forensics careers",
        "AI security research",
      ],
      jsonLd: breadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Careers", path: "/careers" },
      ]),
    }),
  component: CareersPage,
});

const pillars = [
  {
    title: "Scientific R&D Freedom",
    desc: "Engage in genuine research, publish peer-reviewed papers, and pioneer novel defenses against emerging global attack vectors.",
    icon: Microscope,
  },
  {
    title: "Mission-Critical Impact",
    desc: "Work on initiatives that directly protect essential public infrastructure, law enforcement capabilities, and national digital security.",
    icon: ShieldCheck,
  },
  {
    title: "Advanced Laboratories",
    desc: "Access dedicated forensic hardware, RF testing equipment, drone ranges, and high-performance computing clusters.",
    icon: Cpu,
  },
  {
    title: "Growth & Academic Collaboration",
    desc: "Continuous technical development, institutional partnerships with universities, and sponsorship for specialized security certifications.",
    icon: GraduationCap,
  },
];

function CareersPage() {
  const { openContactModal } = useContactModal();

  return (
    <div className="min-h-screen bg-background">
      <Nav />
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[#002147] pt-32 pb-24 sm:pt-40 sm:pb-32 text-white border-b border-white/10">
          <div className="absolute inset-0 grid-bg-dark opacity-20 pointer-events-none" />
          <div className="mx-auto max-w-[1140px] px-6 lg:px-8">
            <Link
              to="/"
              hash="company"
              className="relative inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/60 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Company
            </Link>
            <div className="relative mt-8 max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#122f53] px-3.5 py-1 text-xs font-mono font-medium text-[#a79d96]">
                <Sparkles className="h-3.5 w-3.5" />
                Careers at QuadrinoMAX
              </span>
              <h1 className="mt-6 text-3xl sm:text-5xl md:text-6xl font-normal text-white tracking-tight leading-tight">
                Innovate with Purpose.{" "}
                <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">
                  Defend the Future.
                </span>
              </h1>
              <p className="mt-6 text-base sm:text-lg text-white/75 leading-relaxed font-light">
                Join an elite multidisciplinary team of cybersecurity researchers, forensic
                investigators, and technology consultants solving high-consequence challenges for
                national security, critical infrastructure, and enterprise resilience.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#open-roles"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#002147] transition-all hover:bg-[#f3f1ee]"
                >
                  View Open Positions
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <button
                  onClick={() => openContactModal("General Career Application")}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:bg-white/10"
                >
                  General Application
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Culture & Pillars Section */}
        <section className="bg-[#f3f1ee] py-20 sm:py-28 border-b border-[#dcd8d3]">
          <div className="mx-auto max-w-[1140px] px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="eyebrow text-xs uppercase tracking-widest text-[#a79d96]">
                Why QuadrinoMAX
              </p>
              <h2 className="mt-3 text-2xl sm:text-4xl font-normal text-[#002147] tracking-tight">
                Where Deep Research Meets{" "}
                <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">
                  Real-World Defense
                </span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#5c6f84] leading-relaxed">
                We cultivate an environment of technical rigor, scientific curiosity, and absolute
                integrity. Here, your contributions safeguard critical digital and physical systems.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-lg border border-[#dcd8d3] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#002147] text-white">
                    <pillar.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-[#002147]">{pillar.title}</h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-[#5c6f84] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Open Positions Section */}
        <section id="open-roles" className="bg-white py-24 sm:py-32 border-b border-[#dcd8d3]">
          <div className="mx-auto max-w-[1140px] px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="eyebrow text-xs uppercase tracking-widest text-[#a79d96]">
                  Opportunities
                </p>
                <h2 className="mt-3 text-2xl sm:text-4xl font-normal text-[#002147] tracking-tight">
                  Open Positions
                </h2>
                <p className="mt-2 text-sm sm:text-base text-[#5c6f84]">
                  Check current availability across research, engineering, and consulting.
                </p>
              </div>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#002147] bg-[#e8eef6] px-3.5 py-1.5 rounded-full self-start md:self-auto">
                0 Open Positions
              </span>
            </div>

            <div className="mt-12 rounded-xl border border-[#dcd8d3] bg-[#f8f7f5] p-10 text-center sm:p-14">
              <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#e8eef6] text-[#002147]">
                <Briefcase className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-[#002147] sm:text-2xl">
                Currently, there are no open positions.
              </h3>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#5c6f84]">
                We do not have any active job openings at the moment. Please check back soon for
                future opportunities, or submit a general application below to be considered when a
                relevant role opens.
              </p>
              <button
                onClick={() => openContactModal("General Career Application")}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#002147] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#122f53]"
              >
                Submit General Application
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* Spontaneous Application CTA */}
        <section className="bg-[#002147] text-white py-20 sm:py-28">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <span className="eyebrow-dark text-xs uppercase tracking-widest text-[#a79d96]">
              Spontaneous Applications
            </span>
            <h2 className="mt-4 text-2xl sm:text-4xl font-normal text-white tracking-tight">
              Interested in future opportunities?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base text-white/75 leading-relaxed font-light">
              We are always glad to connect with talented professionals in reverse engineering,
              cyber threat intelligence, embedded security, and forensic investigation. Share your
              portfolio or CV for future consideration.
            </p>
            <button
              onClick={() => openContactModal("Spontaneous Career Inquiry")}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#002147] transition-all hover:bg-[#f3f1ee]"
            >
              Submit General Application
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
