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
    <div className="panel mt-8 p-4 sm:mt-12 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-primary/20 text-cyan">
              <ShieldAlert className="h-3.5 w-3.5" />
            </span>
            <p className="eyebrow">Real-Time Threat Intelligence</p>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-bold mt-1">
            Global Zero-Day & CVE Vulnerability Stream
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Live feeds continuously monitored and pre-mitigated across all Aegion-protected clusters.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Severity filter buttons */}
          <div className="flex items-center rounded-lg border border-border bg-background/50 p-1 text-xs">
            {(["ALL", "CRITICAL", "HIGH"] as const).map((sev) => (
              <button
                key={sev}
                onClick={() => setFilter(sev)}
                className={`min-h-10 rounded-md px-3 py-2 transition-colors ${
                  filter === sev
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground"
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
            className="h-10 gap-1.5 border-border text-xs"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isFetching ? "animate-spin text-cyan" : ""}`} />
            <span className="hidden sm:inline">Refresh</span>
          </Button>
        </div>
      </div>

      {/* Advisory list */}
      <div className="mt-6 space-y-4">
        {isLoading ? (
          <div className="py-12 text-center text-sm text-muted-foreground">
            Loading real-time security advisories...
          </div>
        ) : (
          filteredData.map((item) => (
            <div
              key={item.cveId}
              className="rounded-xl border border-border/80 bg-background/40 p-4 transition-all hover:border-cyan/40 hover:bg-background/70"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="font-mono text-xs font-bold text-foreground bg-surface px-2 py-0.5 rounded border border-border">
                    {item.cveId}
                  </span>
                  <Badge
                    variant={item.severity === "CRITICAL" ? "destructive" : "secondary"}
                    className="text-[11px] font-mono px-2 py-0"
                  >
                    CVSS {item.cvss} · {item.severity}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{item.publishedDate}</span>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-mono text-cyan">
                  <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                  <span>{item.aegionStatus}</span>
                </div>
              </div>

              <h4 className="mt-2.5 font-semibold text-sm sm:text-base text-foreground">
                {item.title}
              </h4>
              <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                {item.details}
              </p>

              <div className="mt-3 flex flex-col gap-2 border-t border-border/40 pt-3 text-[11px] font-mono text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                <span className="min-w-0 break-words">Vector: <span className="text-foreground">{item.affectedComponent}</span></span>
                <span className="flex shrink-0 items-center gap-1 text-cyan">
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
