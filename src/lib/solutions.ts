import {
  Cloud,
  Code2,
  Cpu,
  Network,
  Radar,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export interface SecuritySolution {
  slug: string;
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
    slug: "cloud-security",
    title: "Cloud Security",
    description: "Secure your cloud infrastructure against evolving threats.",
    tags: "AWS · Azure · GCP",
    icon: Cloud,
    overview:
      "Protect cloud accounts, workloads, data, and identities with security controls designed for environments that change constantly. A coordinated cloud program helps teams understand what they run, reduce risky exposure, and respond consistently across providers.",
    challenges:
      "Cloud resources can be created across multiple accounts and regions faster than manual reviews can keep up. Misconfigurations, excessive permissions, exposed services, and incomplete logging can leave gaps that are difficult to see from any one console.",
    capabilities: [
      "Review cloud configurations, identity permissions, and externally exposed services.",
      "Prioritize misconfigurations and vulnerabilities by business context and potential impact.",
      "Improve workload, container, and cloud data protection controls.",
      "Establish monitoring, logging, and response practices across cloud accounts.",
    ],
    outcomes: [
      "A clearer inventory of cloud assets, owners, and security posture.",
      "A prioritized remediation plan that teams can put into practice.",
      "More consistent safeguards for access, data, workloads, and network exposure.",
    ],
  },
  {
    slug: "endpoint-security",
    title: "Endpoint Security",
    description: "Protect devices and workloads with behavioral detection.",
    tags: "EDR · XDR · MDM",
    icon: Cpu,
    overview:
      "Strengthen security across employee devices, servers, and workloads with prevention, behavior-based detection, and response processes. Endpoint controls help security teams identify suspicious activity where it begins and contain affected devices when needed.",
    challenges:
      "Laptops, servers, and remote devices connect from many locations and run different software. Inconsistent patching, unmanaged devices, and noisy alerts can make it harder to spot malicious behavior and understand its scope.",
    capabilities: [
      "Assess endpoint coverage, sensor health, policy consistency, and device inventory.",
      "Review detection rules and response workflows for common attack behaviors.",
      "Improve patching, hardening, and access controls for endpoints and workloads.",
      "Define containment and investigation steps for suspected device compromise.",
    ],
    outcomes: [
      "Better visibility into protected and unmanaged endpoints.",
      "More actionable endpoint alerts and clearer investigation procedures.",
      "A repeatable approach to contain, investigate, and recover affected devices.",
    ],
  },
  {
    slug: "network-security",
    title: "Network Security",
    description: "Detect and prevent intrusions across every segment.",
    tags: "NDR · ZTNA · Firewall",
    icon: Network,
    overview:
      "Reduce network risk with practical visibility, segmentation, secure access, and detection controls. A well-designed network security program helps teams understand communication paths and limit unnecessary access between users, devices, applications, and services.",
    challenges:
      "Hybrid infrastructure and legacy networks create complex paths between systems. Broad access rules and limited traffic visibility can make lateral movement difficult to detect and containment harder during an incident.",
    capabilities: [
      "Map key network zones, trust boundaries, exposed services, and critical communication paths.",
      "Review firewall policies, remote access, and zero-trust access controls.",
      "Identify segmentation opportunities around sensitive systems and workloads.",
      "Improve network telemetry and intrusion detection triage processes.",
    ],
    outcomes: [
      "A better understanding of network exposure and high-risk pathways.",
      "A prioritized plan to tighten access and strengthen segmentation.",
      "Improved context for investigating suspicious network activity.",
    ],
  },
  {
    slug: "application-security",
    title: "Application Security",
    description: "Find and fix vulnerabilities before attackers do.",
    tags: "SAST · DAST · API",
    icon: Code2,
    overview:
      "Integrate security into the application lifecycle, from design and development through release and operation. The goal is to help engineering teams identify important weaknesses early, remediate them efficiently, and protect APIs and software dependencies.",
    challenges:
      "Fast release cycles, complex dependencies, and growing API surfaces can introduce vulnerabilities faster than periodic reviews catch them. Security findings are only useful when developers can understand and prioritize fixes in their delivery workflow.",
    capabilities: [
      "Assess application architecture, threat models, and secure development practices.",
      "Review source code, running applications, APIs, and dependency risks.",
      "Prioritize findings by exploitability, exposure, and business impact.",
      "Define practical remediation guidance and security checks for CI/CD pipelines.",
    ],
    outcomes: [
      "A more visible application and API attack surface.",
      "Clearer, developer-oriented remediation priorities.",
      "Security checks that fit into the software delivery process.",
    ],
  },
  {
    slug: "managed-security",
    title: "Managed Security",
    description: "An extension of your team, from strategy to operations.",
    tags: "MSSP · vCISO · GRC",
    icon: ShieldCheck,
    overview:
      "Extend your security capability with experienced guidance and operational support aligned to your organization’s risks and resources. Managed security can help establish priorities, strengthen governance, and coordinate day-to-day security work.",
    challenges:
      "Organizations may need specialist expertise and consistent security operations without having every role available internally. Competing priorities, changing requirements, and unclear ownership can slow improvement.",
    capabilities: [
      "Develop a security roadmap aligned to business priorities and risk tolerance.",
      "Provide virtual security leadership and support for governance decisions.",
      "Coordinate risk reviews, policy development, and compliance readiness activities.",
      "Support security operations, incident preparation, and ongoing improvement.",
    ],
    outcomes: [
      "Clearer ownership and a realistic, prioritized security roadmap.",
      "Consistent support for security leadership and operational teams.",
      "Better alignment between security work, business risk, and compliance needs.",
    ],
  },
  {
    slug: "security-operations",
    title: "Security Operations",
    description: "24/7 monitoring, threat hunting and incident response.",
    tags: "SOC · SIEM · SOAR",
    icon: Radar,
    overview:
      "Build a disciplined operational capability to monitor security signals, investigate suspicious activity, and coordinate response. Effective security operations combine useful telemetry, tuned detections, practiced workflows, and clear escalation paths.",
    challenges:
      "Large volumes of alerts and disconnected tools can overwhelm teams. Gaps in telemetry, inconsistent triage, and unclear incident ownership may delay investigation and response.",
    capabilities: [
      "Review monitoring coverage, log sources, detection logic, and escalation workflows.",
      "Tune alerting to improve signal quality and investigation context.",
      "Support threat hunting and investigation across endpoint, identity, cloud, and network data.",
      "Prepare incident response playbooks, communications, and recovery coordination.",
    ],
    outcomes: [
      "More consistent alert triage and incident handling.",
      "Improved context for identifying and investigating suspicious activity.",
      "Clearer response roles, escalation paths, and post-incident improvement actions.",
    ],
  },
];
