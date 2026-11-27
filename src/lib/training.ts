import {
  BookOpen,
  BriefcaseBusiness,
  GraduationCap,
  Lightbulb,
  Microscope,
  Network,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export interface TrainingProgram {
  slug: string;
  num: string;
  title: string;
  image: string;
  imageAlt: string;
  subtitle: string;
  description: string;
  overview: string;
  items: string[];
  outcomes: string[];
  icon: LucideIcon;
}

export const trainingPrograms: TrainingProgram[] = [
  {
    slug: "academic-courses",
    num: "01",
    title: "Academic Courses",
    image: "/document-images/training-academic.jpg",
    imageAlt: "Students attending a QuadrinoMAX cybersecurity course",
    subtitle: "Structured learning and knowledge development",
    description:
      "Build conceptual foundations and applied knowledge in cybersecurity, digital forensics, artificial intelligence, information technology, and security studies.",
    overview:
      "Designed in collaboration with academic partners, these structured courses blend theoretical rigor with practical case studies to prepare students for specialized careers in security and technology.",
    items: [
      "Foundation and advanced learning modules",
      "Curriculum-aligned technical subjects",
      "Project-based learning and case studies",
      "Guest lectures and academic collaborations",
    ],
    outcomes: [
      "Strong conceptual mastery across core cybersecurity and forensic domains.",
      "Hands-on project portfolios grounded in realistic technical scenarios.",
      "Direct exposure to industry practitioners and research methodologies.",
    ],
    icon: BookOpen,
  },
  {
    slug: "professional-training-programmes",
    num: "02",
    title: "Professional Training Programmes",
    image: "/document-images/training-professional.jpg",
    imageAlt: "Security professionals collaborating at an operations desk",
    subtitle: "Workforce capability and professional excellence",
    description:
      "Strengthen the knowledge and practical capabilities of individuals and teams working in technology, cybersecurity, investigations, and security management.",
    overview:
      "Tailored for working professionals, technical teams, and organizational leaders seeking immediately applicable skills in cyber defense, incident preparedness, and digital investigations.",
    items: [
      "Cybersecurity awareness and risk management",
      "Digital investigation and forensic methodologies",
      "Cyber incident response and preparedness",
      "Security governance and technology risk",
      "Training tailored to organizational requirements",
    ],
    outcomes: [
      "Improved team readiness for cyber incidents and operational risk.",
      "Standardized investigative and forensic handling capabilities.",
      "Training modules customized to sector and regulatory requirements.",
    ],
    icon: BriefcaseBusiness,
  },
  {
    slug: "research-internship-programmes",
    num: "03",
    title: "Research Internship Programmes",
    image: "/document-images/training-internship.jpg",
    imageAlt: "Interns learning digital forensics in a supervised laboratory",
    subtitle: "Explore. Investigate. Innovate.",
    description:
      "Opportunities for eligible students and early-career researchers to explore emerging technologies and contribute to supervised projects.",
    overview:
      "Immersive supervised internships inside QuadrinoMAX laboratories where emerging researchers work alongside domain specialists on live prototypes, forensic methodologies, and AI security models.",
    items: [
      "Cybersecurity and digital forensics",
      "Artificial intelligence and machine learning",
      "Digital evidence and investigative technologies",
      "Emerging technologies and security research",
      "Research methods and prototype development",
    ],
    outcomes: [
      "Supervised hands-on experience in applied security and R&D workflows.",
      "Practical contribution to proof-of-concept tools and research studies.",
      "Mentorship from senior researchers and technical directors.",
    ],
    icon: Microscope,
  },
  {
    slug: "fellowship-programmes",
    num: "04",
    title: "Fellowship Programmes",
    image: "/document-images/training-fellowship.jpg",
    imageAlt: "Researchers collaborating on a technology project",
    subtitle: "Developing future researchers and thought leaders",
    description:
      "Support advanced learning, independent inquiry, and interdisciplinary collaboration through appropriately structured fellowship initiatives.",
    overview:
      "Structured research fellowships empowering scholars and practitioners to pursue deep independent inquiry across national security technology, digital forensics, and cyber policy.",
    items: [
      "Cybersecurity and emerging technology research",
      "Digital forensics and law enforcement technology",
      "Technology policy and national security studies",
      "Collaborative research and publication development",
      "Mentorship and knowledge exchange",
    ],
    outcomes: [
      "Peer-reviewed publications, whitepapers, and technical contributions.",
      "Interdisciplinary collaboration across academia, law enforcement, and industry.",
      "Long-term leadership development in security science and policy.",
    ],
    icon: GraduationCap,
  },
  {
    slug: "technical-courses-and-hands-on-labs",
    num: "05",
    title: "Technical Courses and Hands-On Labs",
    image: "/document-images/training-technical-labs.jpg",
    imageAlt: "Instructor guiding learners through hands-on technical lab work",
    subtitle: "Practical skills for real-world challenges",
    description:
      "Applied learning through demonstrations, supervised laboratory activities, practical exercises, and project-oriented assignments in controlled environments.",
    overview:
      "Intensive, lab-first technical courses conducted in isolated, authorized environments where learners practice forensic extraction, penetration testing, and secure architecture design.",
    items: [
      "Digital forensics and forensic tool methodologies",
      "Network security and vulnerability assessment",
      "Ethical hacking and penetration-testing fundamentals",
      "AI and machine learning applications",
      "Incident investigation and security analytics",
      "Secure system design and cyber resilience",
    ],
    outcomes: [
      "Operational proficiency with industry-standard forensic and security toolchains.",
      "Practical experience identifying vulnerabilities and investigating incidents.",
      "Confidence applying defensive engineering in controlled lab scenarios.",
    ],
    icon: Network,
  },
  {
    slug: "workshops-and-masterclasses",
    num: "06",
    title: "Workshops and Masterclasses",
    image: "/document-images/training-workshops.jpg",
    imageAlt: "Participants taking part in an instructor-led technology workshop",
    subtitle: "Focused learning. Collaborative innovation.",
    description:
      "Focused opportunities to explore specialized subjects, exchange expertise, and engage with current technical and professional challenges.",
    overview:
      "High-intensity, expert-led sessions designed for deep dives into specialized topics—from emerging cyber threats and AI-driven investigations to academic research writing and strategy.",
    items: [
      "Expert-led technical workshops",
      "Research methodology and academic writing",
      "Emerging cyber threats and defensive practices",
      "AI applications in security and investigations",
      "Technology policy and security strategy",
      "Industry-oriented demonstrations and case studies",
    ],
    outcomes: [
      "Rapid upskilling on focused, high-priority technical and policy topics.",
      "Interactive peer exchange with subject-matter experts.",
      "Actionable takeaways backed by real-world case demonstrations.",
    ],
    icon: Lightbulb,
  },
  {
    slug: "tabletop-exercises-and-simulation-based-training",
    num: "07",
    title: "Tabletop Exercises and Simulation-Based Training",
    image: "/document-images/training-tabletop.jpg",
    imageAlt: "A team discussing a simulated security incident during an exercise",
    subtitle: "Prepare. Respond. Learn.",
    description:
      "Scenario-based discussions help teams examine decisions, responsibilities, communication, and response procedures during simulated security incidents.",
    overview:
      "Structured, non-disruptive simulation exercises that stress-test executive decision-making, crisis communications, and inter-agency incident response protocols before a real crisis occurs.",
    items: [
      "Cyber incident response scenarios",
      "Ransomware and data breach simulations",
      "Digital infrastructure disruption scenarios",
      "Crisis communication and escalation exercises",
      "Law enforcement and inter-agency coordination",
      "Post-exercise evaluation and lessons learned",
    ],
    outcomes: [
      "Validated incident response playbooks and clearer escalation roles.",
      "Improved coordination across technical, legal, leadership, and agency teams.",
      "Comprehensive after-action reports highlighting concrete readiness gaps.",
    ],
    icon: ShieldCheck,
  },
];
