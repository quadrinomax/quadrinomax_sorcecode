import {
  ArrowUpRight,
  Cloud,
  Database,
  Fingerprint,
  Globe,
  Lock,
  type LucideIcon,
} from "lucide-react";

export interface SecuritySolution {
  slug: string;
  num: string;
  title: string;
  description: string;
  tags: string;
  icon: LucideIcon;
  overview: string;
  challenges: string;
  capabilities: string[];
  outcomes: string[];
}

export const securitySolutions: SecuritySolution[] = [
  {
    slug: "cybersecurity-solutions",
    num: "01",
    title: "Cybersecurity Solutions",
    description:
      "Security assessments, threat analysis, vulnerability management, and cyber risk mitigation.",
    tags: "Risk Assessment · VAPT · Threat Intelligence · Resilience",
    icon: Lock,
    overview:
      "Protect critical digital assets, networks, and enterprise infrastructure through structured risk assessments, proactive vulnerability testing, and resilient security architectures designed for high-trust environments.",
    challenges:
      "Organizations face rapidly evolving threat vectors, expanding attack surfaces, and complex compliance mandates. Without continuous visibility and prioritized remediation, critical vulnerabilities can remain undetected until exploitation.",
    capabilities: [
      "Cybersecurity Risk Assessment",
      "Vulnerability Assessment and Penetration Testing",
      "Threat Intelligence and Analysis",
      "Network and Infrastructure Security",
      "Incident Response and Cyber Resilience",
      "Security Governance and Compliance",
    ],
    outcomes: [
      "Comprehensive visibility into organizational cyber risk and exposure.",
      "Prioritized, actionable remediation roadmaps validated by penetration testing.",
      "Stronger incident response readiness and regulatory compliance posture.",
    ],
  },
  {
    slug: "digital-and-cyber-forensics",
    num: "02",
    title: "Digital and Cyber Forensics",
    description:
      "Digital evidence examination, forensic investigations, incident analysis, and evidence preservation.",
    tags: "System Forensics · Mobile · Network · Cloud",
    icon: Fingerprint,
    overview:
      "Support law enforcement, legal proceedings, and enterprise incident investigations with scientifically sound digital evidence acquisition, preservation, and multi-platform forensic analysis.",
    challenges:
      "Modern cybercrimes and security incidents span endpoints, mobile devices, encrypted cloud workloads, and volatile network traffic. Improper handling can compromise evidence integrity and chain-of-custody admissibility.",
    capabilities: [
      "Computer and System Forensics",
      "Mobile Device Forensics",
      "Network Forensics",
      "Cloud Forensics",
      "Cybercrime Investigation",
      "Digital Evidence Acquisition and Preservation",
      "Multimedia and Image Forensics",
    ],
    outcomes: [
      "Forensically sound evidence preservation adhering to strict chain-of-custody standards.",
      "Clear reconstruction of attack timelines, root causes, and adversary artifacts.",
      "Defensible technical reporting for legal, regulatory, and investigative use.",
    ],
  },
  {
    slug: "ai-and-machine-learning",
    num: "03",
    title: "Artificial Intelligence and Machine Learning",
    description:
      "AI-enabled analytics, intelligent automation, and responsible AI implementation.",
    tags: "AI R&D · Predictive Analytics · Computer Vision · Explainable AI",
    icon: Database,
    overview:
      "Harness applied artificial intelligence, deep learning, and predictive analytics to automate complex threat detection, enhance investigative workflows, and deploy trustworthy, explainable intelligent systems.",
    challenges:
      "High-volume security telemetry and unstructured multimedia data overwhelm manual analysis. Meanwhile, deploying opaque or unverified AI models in security-sensitive operations introduces reliability and governance risks.",
    capabilities: [
      "Artificial Intelligence Research and Development",
      "Machine Learning and Predictive Analytics",
      "Deep Learning and Neural Networks",
      "Computer Vision and Image Analytics",
      "Natural Language Processing",
      "AI-driven Cybersecurity",
      "Responsible and Explainable AI",
    ],
    outcomes: [
      "Faster anomaly detection and automated triage across large-scale datasets.",
      "Domain-specific computer vision and NLP models tailored to operational needs.",
      "Transparent, auditable AI systems aligned with responsible governance principles.",
    ],
  },
  {
    slug: "security-research-and-development",
    num: "04",
    title: "Security Research and Development",
    description: "Applied research, prototype development, and technology evaluation.",
    tags: "Applied R&D · Prototypes · Emerging Tech · Publications",
    icon: Cloud,
    overview:
      "Bridge scientific inquiry and operational deployment through dedicated cybersecurity and forensic research, rapid proof-of-concept engineering, and independent evaluation of emerging technologies.",
    challenges:
      "Off-the-shelf security tools rarely address specialized national security, law enforcement, or next-generation threat scenarios. Organizations need bespoke research capabilities to validate new approaches before full-scale adoption.",
    capabilities: [
      "Applied Cybersecurity Research",
      "Digital Forensics Research",
      "AI-based Security Systems",
      "Prototype and Proof-of-Concept Development",
      "Emerging Technology Evaluation",
      "Collaborative Research and Innovation",
      "Research Publications and Technical Development",
    ],
    outcomes: [
      "Validated, field-ready prototypes addressing complex security gaps.",
      "Objective technical evaluations of emerging security platforms and tools.",
      "Collaborative innovation backed by rigorous scientific methodology.",
    ],
  },
  {
    slug: "drone-and-emerging-technology-security",
    num: "05",
    title: "Drone and Emerging Technology Security",
    description:
      "Research and advisory support for unmanned systems, counter-drone strategies, and associated security challenges.",
    tags: "UAV Security · C-UAS · Autonomous Systems · IoT & Robotics",
    icon: ArrowUpRight,
    overview:
      "Address the unique cyber-physical risks of unmanned aerial vehicles (UAVs), autonomous robotics, and connected IoT ecosystems through specialized threat assessment, counter-UAS research, and policy advisory.",
    challenges:
      "The rapid proliferation of commercial and autonomous drones introduces airspace, telemetry, and critical infrastructure security risks that traditional perimeter defenses are not built to detect or mitigate.",
    capabilities: [
      "UAV and Drone Security Research",
      "Counter-Unmanned Aircraft Systems (C-UAS)",
      "Drone Threat Assessment",
      "Autonomous Systems Security",
      "Drone Policy and Regulatory Research",
      "Critical Infrastructure Protection",
      "IoT and Robotics Security",
    ],
    outcomes: [
      "Actionable threat assessments for airspace and critical facility protection.",
      "Informed counter-UAS evaluation and mitigation strategies.",
      "Hardened security architectures for autonomous and IoT-enabled systems.",
    ],
  },
  {
    slug: "technology-strategy-and-consulting",
    num: "06",
    title: "Technology Strategy and Consulting",
    description:
      "Technology roadmaps, security frameworks, governance, and digital transformation advisory.",
    tags: "Roadmaps · GRC · Digital Transformation · Policy Advisory",
    icon: Globe,
    overview:
      "Align technology modernization, cloud architecture, and national security policy with resilient cybersecurity governance and practical, phased execution roadmaps.",
    challenges:
      "Digital transformation initiatives and AI adoption often outpace security governance, leaving leadership without clear risk frameworks, compliance alignment, or cohesive architectural direction.",
    capabilities: [
      "Technology Strategy and Roadmap Development",
      "Cybersecurity Governance and Risk Management",
      "Digital Transformation Advisory",
      "AI and Emerging Technology Strategy",
      "Security Compliance and Framework Advisory",
      "Enterprise Architecture and Cloud Strategy",
      "National Security and Technology Policy Advisory",
    ],
    outcomes: [
      "Clear, executive-ready technology and cybersecurity transformation roadmaps.",
      "Cohesive governance frameworks aligned with regulatory and operational goals.",
      "Strategic clarity for adopting cloud, AI, and emerging security technologies.",
    ],
  },
];
