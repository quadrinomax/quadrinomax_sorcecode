import {
  Building2,
  Cpu,
  GraduationCap,
  Landmark,
  Plane,
  Shield,
  type LucideIcon,
} from "lucide-react";

export interface IndustryDetail {
  slug: string;
  num: string;
  name: string;
  description: string;
  buttonLabel: string;
  icon: LucideIcon;
  overview: string;
  challenges: string;
  points: string[];
  outcomes: string[];
}

export const industriesData: IndustryDetail[] = [
  {
    slug: "government-and-public-sector",
    num: "01",
    name: "Government and Public Sector",
    description:
      "Support public institutions with security, technology advisory, and operationally informed research.",
    buttonLabel: "Explore Government Security",
    icon: Landmark,
    overview:
      "Public institutions require resilient digital infrastructure, sound technology governance, and evidence-informed security research to protect citizen services, sensitive data, and national priorities.",
    challenges:
      "Government agencies balance legacy modernization with strict regulatory mandates, sophisticated nation-state and cybercrime threats, and increasing demand for responsible AI adoption.",
    points: [
      "Government Cybersecurity and Digital Infrastructure Protection",
      "Public Sector Technology Strategy",
      "Cyber Risk Assessment and Management",
      "National and Internal Security Research",
      "AI and Emerging Technology Applications",
      "Digital Governance and Data Protection",
      "Technology Policy and Strategic Advisory",
    ],
    outcomes: [
      "Hardened public-sector digital infrastructure and data protection controls.",
      "Clear technology strategy and policy advisory tailored to institutional mandates.",
      "Operationally informed research supporting national and internal security.",
    ],
  },
  {
    slug: "it-and-enterprise-organizations",
    num: "02",
    name: "IT and Enterprise Organizations",
    description:
      "Strengthen digital trust, protect business information, and build sustainable technology capabilities.",
    buttonLabel: "Explore Enterprise Solutions",
    icon: Building2,
    overview:
      "Modern enterprises depend on secure cloud infrastructure, resilient networks, and trustworthy automation to scale operations while protecting intellectual property and customer trust.",
    challenges:
      "Rapid cloud expansion, distributed workforces, and accelerated digital transformation create complex attack surfaces, compliance pressures, and operational risk.",
    points: [
      "Enterprise Cybersecurity and Risk Management",
      "Network and Cloud Infrastructure Security",
      "Vulnerability Assessment and Penetration Testing",
      "Data Protection and Privacy",
      "AI and Machine Learning Integration",
      "Digital Transformation and Automation",
      "Security Governance and Compliance",
    ],
    outcomes: [
      "Reduced enterprise cyber risk through proactive VAPT and cloud hardening.",
      "Aligned security governance and regulatory compliance across business units.",
      "Secure integration of AI, machine learning, and intelligent automation.",
    ],
  },
  {
    slug: "law-enforcement-and-forensic-services",
    num: "03",
    name: "Law Enforcement and Forensic Services",
    description:
      "Support digital evidence examination, forensic investigations, and investigative technology.",
    buttonLabel: "Explore Forensic Solutions",
    icon: Shield,
    overview:
      "Equip investigative teams and forensic laboratories with scientifically validated methodologies, multi-device digital forensics, and AI-assisted analytical capabilities.",
    challenges:
      "Cybercrime and modern investigations involve massive volumes of encrypted mobile, computer, cloud, and multimedia evidence requiring rapid, forensically sound preservation and analysis.",
    points: [
      "Digital and Cyber Forensic Investigation",
      "Computer and Mobile Device Forensics",
      "Cybercrime Investigation Support",
      "Digital Evidence Acquisition and Preservation",
      "Multimedia and Video Forensics",
      "AI-based Investigative Research",
      "Cyber Threat Analysis and Intelligence",
    ],
    outcomes: [
      "Defensible digital evidence acquisition and chain-of-custody preservation.",
      "Accelerated investigative triage across mobile, computer, and multimedia artifacts.",
      "Actionable cyber threat intelligence supporting complex case resolution.",
    ],
  },
  {
    slug: "energy-and-critical-infrastructure",
    num: "04",
    name: "Energy and Critical Infrastructure",
    description:
      "Address resilience, data protection, and security priorities across essential services.",
    buttonLabel: "Explore Infrastructure Security",
    icon: Cpu,
    overview:
      "Safeguard essential energy, utility, and industrial operations by securing operational technology (OT), industrial control systems (ICS), and SCADA networks against disruption.",
    challenges:
      "Converging IT and OT environments expose legacy industrial controllers and critical facilities to targeted cyber threats where downtime directly impacts public safety and essential services.",
    points: [
      "Critical Infrastructure Cybersecurity",
      "Industrial Control Systems (ICS) Security",
      "Operational Technology (OT) Security",
      "SCADA Security Assessment",
      "Cyber Risk and Vulnerability Management",
      "Incident Preparedness and Resilience",
      "Infrastructure Threat Intelligence",
    ],
    outcomes: [
      "Comprehensive visibility into OT, ICS, and SCADA security posture.",
      "Prioritized risk mitigation preserving continuous operational availability.",
      "Tested incident preparedness and resilience playbooks for critical facilities.",
    ],
  },
  {
    slug: "education-and-research-institutions",
    num: "05",
    name: "Education and Research Institutions",
    description:
      "Develop technical capability and support applied research, learning, and collaboration.",
    buttonLabel: "Explore Research Collaboration",
    icon: GraduationCap,
    overview:
      "Partner with universities, laboratories, and academic centers to build specialized cybersecurity and digital forensics labs, advance joint R&D, and cultivate next-generation talent.",
    challenges:
      "Academic and research institutions need practical industry alignment, modern laboratory infrastructure, and collaborative frameworks to translate theoretical research into real-world security impact.",
    points: [
      "Cybersecurity Research and Development",
      "Digital Forensics and Research Laboratories",
      "AI and Machine Learning Research",
      "Academic and Institutional Collaboration",
      "Research Project Development",
      "Professional Training and Capacity Building",
      "Technology Innovation and Knowledge Exchange",
    ],
    outcomes: [
      "Joint R&D initiatives and peer-reviewed technical innovation.",
      "Modernized digital forensics and cybersecurity research laboratories.",
      "Structured capacity building, fellowships, and hands-on technical training.",
    ],
  },
  {
    slug: "aerospace-drones-and-emerging-technologies",
    num: "06",
    name: "Aerospace, Drones and Emerging Technologies",
    description:
      "Explore security challenges and responsible practices for unmanned and emerging systems.",
    buttonLabel: "Explore Emerging Technologies",
    icon: Plane,
    overview:
      "Advance security research, threat assessment, and regulatory readiness for unmanned aerial vehicles (UAVs), counter-UAS defenses, autonomous robotics, and aerospace ecosystems.",
    challenges:
      "Autonomous systems, commercial drones, and connected aerospace platforms introduce novel RF, firmware, and airspace vulnerabilities that outpace conventional security standards.",
    points: [
      "UAV and Drone Security Research",
      "Counter-Unmanned Aircraft Systems (C-UAS)",
      "Drone Threat Assessment",
      "Autonomous Systems and Robotics Security",
      "AI-enabled Emerging Technologies",
      "Aerospace Cybersecurity Research",
      "Drone Policy and Regulatory Advisory",
      "Critical Infrastructure and Aviation Security",
    ],
    outcomes: [
      "Rigorous threat assessments for UAVs, robotics, and aviation environments.",
      "Evaluated counter-UAS strategies and airspace protection frameworks.",
      "Policy and regulatory advisory supporting safe, compliant deployment.",
    ],
  },
];
