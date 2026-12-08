import { ArrowRight, Cloud, BookOpen, BriefcaseBusiness, Check, GraduationCap, Lightbulb, Microscope, Network, ShieldCheck } from "lucide-react";
import { useContactModal } from "@/components/site/ContactModal";
import { SectionHead, wrap } from "../shared";

export function Expertise() {
  const capabilities = [
    "Cybersecurity architecture, threat intelligence, and risk analysis",
    "Digital forensics and cybercrime investigation methodologies",
    "AI, machine learning, and deep learning applications",
    "Data analytics and intelligent security systems",
    "Malware analysis and digital incident investigation",
    "Cloud, network, and infrastructure security",
    "Drone security, unmanned systems, and technology policy research",
    "Security research, prototyping, and technical evaluation",
    "Cybersecurity awareness, capacity building, and professional training",
  ];
  const approach = [
    [
      "Assess",
      "Understand your technical environment, operational challenges, and security requirements.",
    ],
    [
      "Design",
      "Develop a tailored approach aligned with your objectives, constraints, and applicable standards.",
    ],
    [
      "Implement",
      "Apply appropriate tools, methodologies, and technical solutions within the agreed scope.",
    ],
    [
      "Evaluate",
      "Review outcomes, document findings, and identify opportunities for continuous improvement.",
    ],
  ];
  const { openContactModal } = useContactModal();

  return (
    <section id="expertise" className="bg-white py-24 sm:py-32 border-b border-[#dcd8d3]">
      <div className={wrap}>
        <SectionHead
          eyebrow="Expertise"
          title={
            <>
              Deep Technical Knowledge.{" "}
              <span className="font-semibold underline decoration-[#a79d96] decoration-2 underline-offset-8">
                Research-Led Innovation.
              </span>
            </>
          }
          sub="Our expertise brings together cybersecurity, digital forensics, artificial intelligence, advanced computing, and technology research. We apply scientific methods and engineering principles to complex challenges, guided by analytical rigor, professional integrity, and practical outcomes."
        />
        <div className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h3 className="text-lg font-semibold text-[#002147]">Core areas of expertise</h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {capabilities.map((capability) => (
                <li key={capability} className="flex gap-3 text-sm leading-relaxed text-[#5c6f84]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#002147]" aria-hidden="true" />
                  {capability}
                </li>
              ))}
            </ul>
          </div>
          <div id="approach" className="rounded-lg bg-[#f3f1ee] p-7 sm:p-9">
            <h3 className="text-lg font-semibold text-[#002147]">Our approach</h3>
            <ol className="mt-6 space-y-6">
              {approach.map(([title, description], index) => (
                <li key={title} className="flex gap-4">
                  <span className="font-mono text-xs font-semibold text-[#a79d96]">
                    0{index + 1}
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-[#002147]">{title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#5c6f84]">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
            <button
              onClick={() => openContactModal("Discuss your technical requirements")}
              className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#002147] hover:text-[#122f53]"
            >
              Discuss your technical requirements <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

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

