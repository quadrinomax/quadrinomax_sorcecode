import {
  BookOpen,
  BriefcaseBusiness,
  Check,
  GraduationCap,
  Lightbulb,
  Microscope,
  Network,
  ShieldCheck,
} from "lucide-react";
import { useContactModal } from "@/components/site/ContactModal";
import { Reveal, SectionHead, wrap } from "../shared";

const trainingPrograms = [
  {
    title: "Academic Courses",
    image: "/document-images/training-academic.jpg",
    imageAlt: "Students attending a QuadrinoMAX cybersecurity course",
    subtitle: "Structured learning and knowledge development",
    description:
      "Build conceptual foundations and applied knowledge in cybersecurity, digital forensics, artificial intelligence, information technology, and security studies.",
    items: [
      "Foundation and advanced learning modules",
      "Curriculum-aligned technical subjects",
      "Project-based learning and case studies",
      "Guest lectures and academic collaborations",
    ],
    icon: BookOpen,
  },
  {
    title: "Professional Training Programmes",
    image: "/document-images/training-professional.jpg",
    imageAlt: "Security professionals collaborating at an operations desk",
    subtitle: "Workforce capability and professional excellence",
    description:
      "Strengthen the knowledge and practical capabilities of individuals and teams working in technology, cybersecurity, investigations, and security management.",
    items: [
      "Cybersecurity awareness and risk management",
      "Digital investigation and forensic methodologies",
      "Cyber incident response and preparedness",
      "Security governance and technology risk",
      "Training tailored to organizational requirements",
    ],
    icon: BriefcaseBusiness,
  },
  {
    title: "Research Internship Programmes",
    image: "/document-images/training-internship.jpg",
    imageAlt: "Interns learning digital forensics in a supervised laboratory",
    subtitle: "Explore. Investigate. Innovate.",
    description:
      "Opportunities for eligible students and early-career researchers to explore emerging technologies and contribute to supervised projects.",
    items: [
      "Cybersecurity and digital forensics",
      "Artificial intelligence and machine learning",
      "Digital evidence and investigative technologies",
      "Emerging technologies and security research",
      "Research methods and prototype development",
    ],
    icon: Microscope,
  },
  {
    title: "Fellowship Programmes",
    image: "/document-images/training-fellowship.jpg",
    imageAlt: "Researchers collaborating on a technology project",
    subtitle: "Developing future researchers and thought leaders",
    description:
      "Support advanced learning, independent inquiry, and interdisciplinary collaboration through appropriately structured fellowship initiatives.",
    items: [
      "Cybersecurity and emerging technology research",
      "Digital forensics and law enforcement technology",
      "Technology policy and national security studies",
      "Collaborative research and publication development",
      "Mentorship and knowledge exchange",
    ],
    icon: GraduationCap,
  },
  {
    title: "Technical Courses and Hands-On Labs",
    image: "/document-images/training-technical-labs.jpg",
    imageAlt: "Instructor guiding learners through hands-on technical lab work",
    subtitle: "Practical skills for real-world challenges",
    description:
      "Applied learning through demonstrations, supervised laboratory activities, practical exercises, and project-oriented assignments in controlled environments.",
    items: [
      "Digital forensics and forensic tool methodologies",
      "Network security and vulnerability assessment",
      "Ethical hacking and penetration-testing fundamentals",
      "AI and machine learning applications",
      "Incident investigation and security analytics",
      "Secure system design and cyber resilience",
    ],
    icon: Network,
  },
  {
    title: "Workshops and Masterclasses",
    image: "/document-images/training-workshops.jpg",
    imageAlt: "Participants taking part in an instructor-led technology workshop",
    subtitle: "Focused learning. Collaborative innovation.",
    description:
      "Focused opportunities to explore specialized subjects, exchange expertise, and engage with current technical and professional challenges.",
    items: [
      "Expert-led technical workshops",
      "Research methodology and academic writing",
      "Emerging cyber threats and defensive practices",
      "AI applications in security and investigations",
      "Technology policy and security strategy",
      "Industry-oriented demonstrations and case studies",
    ],
    icon: Lightbulb,
  },
  {
    title: "Tabletop Exercises and Simulation-Based Training",
    image: "/document-images/training-tabletop.jpg",
    imageAlt: "A team discussing a simulated security incident during an exercise",
    subtitle: "Prepare. Respond. Learn.",
    description:
      "Scenario-based discussions help teams examine decisions, responsibilities, communication, and response procedures during simulated security incidents.",
    items: [
      "Cyber incident response scenarios",
      "Ransomware and data breach simulations",
      "Digital infrastructure disruption scenarios",
      "Crisis communication and escalation exercises",
      "Law enforcement and inter-agency coordination",
      "Post-exercise evaluation and lessons learned",
    ],
    icon: ShieldCheck,
  },
];

export function Training() {
  const participants = [
    ["Students and Graduates", "Academic learning, technical courses, and research internships."],
    ["Researchers and Academics", "Research development, specialist workshops, and fellowships."],
    [
      "Law Enforcement and Security Professionals",
      "Investigative technology, cyber preparedness, and tabletop exercises.",
    ],
    [
      "Organizations and Institutions",
      "Customized professional development and team capability building.",
    ],
  ];
  const methodology = [
    [
      "Learn",
      "Build conceptual understanding through structured instruction and guided learning materials.",
    ],
    [
      "Apply",
      "Develop practical skills through demonstrations, laboratory exercises, and realistic case studies.",
    ],
    [
      "Collaborate",
      "Encourage teamwork, research discussion, peer learning, and interdisciplinary problem-solving.",
    ],
    [
      "Evaluate",
      "Assess learning outcomes and identify opportunities for further professional development.",
    ],
  ];
  const { openContactModal } = useContactModal();

  return (
    <section id="training" className="bg-[#f3f1ee] py-24 sm:py-32 border-b border-[#dcd8d3]">
      <div className={wrap}>
        <SectionHead
          eyebrow="Training & Professional Development"
          title={
            <>
              Learn with Purpose. Research with Impact.{" "}
              <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">
                Train for Tomorrow.
              </span>
            </>
          }
          sub="We support students, researchers, working professionals, law enforcement personnel, government stakeholders, and organizations through academic learning, specialized technical training, research opportunities, and scenario-based exercises."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {trainingPrograms.map(
            ({ title, image, imageAlt, subtitle, description, items, icon: Icon }, index) => (
              <Reveal key={title} delay={Math.min(index * 70, 350)}>
                <article className="group h-full overflow-hidden rounded-lg border border-[#dcd8d3] bg-white transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <img
                    src={image}
                    alt={imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="p-7">
                    <div className="flex items-center justify-between">
                      <Icon className="h-6 w-6 text-[#002147]" aria-hidden="true" />
                      <span className="font-mono text-xs text-[#a79d96]">0{index + 1}</span>
                    </div>
                    <h3 className="mt-6 text-lg font-semibold text-[#002147]">{title}</h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#5c6f84]">
                      {subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#5c6f84]">{description}</p>
                    <ul className="mt-5 space-y-2">
                      {items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2 text-xs leading-relaxed text-[#5c6f84]"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#002147]"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ),
          )}
        </div>
        <p className="mt-6 text-xs leading-relaxed text-[#5c6f84]">
          Programme delivery, eligibility, duration, supervision, funding, and selection depend on
          the individual programme. Practical activities take place in authorized environments, and
          tabletop exercises use simulations rather than live operational systems.
        </p>
        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold text-[#002147]">Who can participate?</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {participants.map(([title, description]) => (
                <div key={title} className="rounded-lg border border-[#dcd8d3] bg-white p-5">
                  <h4 className="text-sm font-semibold text-[#002147]">{title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#5c6f84]">{description}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-[#002147]">Our training methodology</h3>
            <ol className="mt-6 space-y-4">
              {methodology.map(([title, description], index) => (
                <li
                  key={title}
                  className="flex gap-4 rounded-lg border border-[#dcd8d3] bg-white p-4"
                >
                  <span className="font-mono text-xs text-[#a79d96]">0{index + 1}</span>
                  <div>
                    <h4 className="text-sm font-semibold text-[#002147]">{title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#5c6f84]">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-lg bg-[#002147] p-8 text-white sm:flex-row sm:items-center sm:p-10">
          <div>
            <h3 className="text-xl font-semibold">Take the next step with QuadrinoMAX</h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">
              Tell us whether you are exploring a research career, strengthening professional
              skills, or preparing your organization for evolving challenges.
            </p>
          </div>
          <button
            onClick={() => openContactModal("Training and professional development")}
            className="shrink-0 rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#002147] hover:bg-[#f3f1ee]"
          >
            Enquire about training
          </button>
        </div>
      </div>
    </section>
  );
}

