import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ShieldAlert, RefreshCw, ExternalLink, CheckCircle2, AlertTriangle, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Advisory {
  cveId: string;
  title: string;
  cvss: number;
  severity: "CRITICAL" | "HIGH" | "MEDIUM";
  affectedComponent: string;
  aegionStatus: "Auto-Neutralized" | "Virtual Patch Active" | "Mitigation Enforced";
  publishedDate: string;
  details: string;
}

const SAMPLE_ADVISORIES: Advisory[] = [
  {
    cveId: "CVE-2025-49210",
    title: "Remote Code Execution via gRPC Deserialization",
    cvss: 9.8,
    severity: "CRITICAL",
    affectedComponent: "Envoy Proxy / Istio Ingress (v1.28-v1.31)",
    aegionStatus: "Virtual Patch Active",
    publishedDate: "2 hours ago",
    details: "Unauthenticated attacker can craft malformed protobuf payload to trigger memory corruption before TLS termination.",
  },
  {
    cveId: "CVE-2025-38144",
    title: "Kernel Privilege Escalation via eBPF Verifier Flaw",
    cvss: 8.8,
    severity: "HIGH",
    affectedComponent: "Linux Kernel 6.6 - 6.11",
    aegionStatus: "Auto-Neutralized",
    publishedDate: "6 hours ago",
    details: "Integer overflow in kernel sub-verifier allows container breakout when non-privileged eBPF is enabled.",
  },
  {
    cveId: "CVE-2025-29402",
    title: "SAML Identity Assertion Replay Vulnerability",
    cvss: 8.6,
    severity: "HIGH",
    affectedComponent: "Enterprise Okta & PingFederate Connectors",
    aegionStatus: "Mitigation Enforced",
    publishedDate: "14 hours ago",
    details: "Clock-skew tolerance validation error allows signed XML assertions to be replayed across multi-tenant sessions.",
  },
  {
    cveId: "CVE-2025-18239",
    title: "JWT Algorithm Confusion via JWKS Key Substitution",
    cvss: 7.5,
    severity: "MEDIUM",
    affectedComponent: "Node.js & Go Microservices Auth Layer",
    aegionStatus: "Auto-Neutralized",
    publishedDate: "1 day ago",
    details: "Public key verification bypass when asymmetric RSA public key is parsed under symmetric HMAC verification.",
  },
];

async function fetchSecurityAdvisories(): Promise<Advisory[]> {
  // Simulate network fetch with small latency
  await new Promise((resolve) => setTimeout(resolve, 350));
  return SAMPLE_ADVISORIES;
}

export function SecurityAdvisories() {
  const [filter, setFilter] = useState<"ALL" | "CRITICAL" | "HIGH">("ALL");

  const { data = [], isLoading, isFetching, refetch } = useQuery({
    queryKey: ["security-advisories"],
    queryFn: fetchSecurityAdvisories,
    staleTime: 1000 * 60 * 5, // 5 minutes cache
  });

  const filteredData = data.filter((item) => {
    if (filter === "ALL") return true;
    return item.severity === filter;
  });

  return (
    <div className="rounded-lg border border-white/10 bg-[#122f53] p-6 sm:p-8 mt-12 text-white">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded bg-white/10 text-white">
              <ShieldAlert className="h-3.5 w-3.5" />
            </span>
            <p className="eyebrow-dark text-xs">Real-Time Threat Intelligence</p>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-normal mt-1 text-white">
            Global Zero-Day & CVE Vulnerability Stream
          </h3>
          <p className="text-xs text-white/60 mt-1">
            Live feeds continuously monitored and pre-mitigated across all Quadrinomax-protected clusters.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Severity filter buttons */}
          <div className="flex items-center rounded-full border border-white/15 bg-[#002147]/80 p-1 text-xs">
            {(["ALL", "CRITICAL", "HIGH"] as const).map((sev) => (
              <button
                key={sev}
                onClick={() => setFilter(sev)}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                  filter === sev
                    ? "bg-white text-[#002147]"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {sev}
              </button>
            ))}
          </div>

          <Button
            size="sm"
            variant="outline"
            onClick={() => refetch()}
            disabled={isFetching}
            className="gap-1.5 rounded-full border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white text-xs h-8 px-3"
          >
            <RefreshCw className={`h-3 w-3 ${isFetching ? "animate-spin text-white" : ""}`} />
            <span className="hidden sm:inline">Refresh</span>
          </Button>
        </div>
      </div>

      {/* Advisory list */}
      <div className="mt-6 space-y-3">
        {isLoading ? (
          <div className="py-12 text-center text-sm text-white/60">
            Loading real-time security advisories...
          </div>
        ) : (
          filteredData.map((item) => (
            <div
              key={item.cveId}
              className="rounded border border-white/10 bg-[#002147]/50 p-4 transition-colors hover:border-white/25"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="font-mono text-xs font-semibold text-white bg-white/10 px-2 py-0.5 rounded border border-white/15">
                    {item.cveId}
                  </span>
                  <Badge
                    variant={item.severity === "CRITICAL" ? "destructive" : "secondary"}
                    className="text-[10px] font-mono px-2 py-0.5 rounded-full"
                  >
                    CVSS {item.cvss} · {item.severity}
                  </Badge>
                  <span className="text-xs text-white/50">{item.publishedDate}</span>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-mono text-[#a79d96]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{item.aegionStatus}</span>
                </div>
              </div>

              <h4 className="mt-2.5 font-medium text-sm sm:text-base text-white">
                {item.title}
              </h4>
              <p className="mt-1 text-xs text-white/70 line-clamp-2 leading-relaxed">
                {item.details}
              </p>

              <div className="mt-3 flex items-center justify-between pt-3 border-t border-white/10 text-[11px] font-mono text-white/50">
                <span>Vector: <span className="text-white/80">{item.affectedComponent}</span></span>
                <span className="text-[#a79d96] flex items-center gap-1">
                  Enforced at Edge
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
