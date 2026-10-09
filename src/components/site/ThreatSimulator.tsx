import { useState, useEffect } from "react";
import { Shield, ShieldAlert, ShieldCheck, Flame, Terminal, Play, RotateCcw, Activity, Zap, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface AttackVector {
  id: string;
  name: string;
  category: string;
  severity: "CRITICAL" | "HIGH" | "ELEVATED";
  initialLogs: string[];
  mitigationLogs: string[];
  peakRps: string;
  targetVector: string;
}

const ATTACK_VECTORS: AttackVector[] = [
  {
    id: "ddos",
    name: "Volumetric L7 API Flood",
    category: "Infrastructure",
    severity: "CRITICAL",
    peakRps: "482,000 req/s",
    targetVector: "Ingress Gateway · /api/v2/authenticate",
    initialLogs: [
      "[ALERT 13:41:02] Anomaly detected: Ingress traffic spike +840% over baseline.",
      "[TRACE 13:41:03] Distributed origin: 14,200 unique residential IP nodes (Mirai-variant botnet).",
      "[WARN  13:41:04] Authentication DB pool saturation reaching 96.4%.",
      "[SYS   13:41:05] Latency degrading: p99 rose from 18ms to 4,210ms.",
    ],
    mitigationLogs: [
      "[AEGION-AI 13:41:06] Initiating eBPF kernel-level synthetic request filtering...",
      "[AEGION-AI 13:41:07] Cryptographic challenge injected into suspicious TCP handshakes.",
      "[AEGION-AI 13:41:08] 99.87% of malicious bot traffic dropped at edge edge-node-04.",
      "[RESOLVED  13:41:09] API cluster stabilized. p99 returned to 19ms. Zero legitimate drops.",
    ],
  },
  {
    id: "sqli",
    name: "Zero-Day SQL Injection",
    category: "Application",
    severity: "CRITICAL",
    peakRps: "24 req/s",
    targetVector: "PostgreSQL Aurora · Customer Financial Ledger",
    initialLogs: [
      "[ALERT 13:41:12] WAF bypass anomaly: Obfuscated hex payload detected in Cookie header.",
      "[TRACE 13:41:13] Payload attempting blind boolean-based extraction on 'user_credentials'.",
      "[WARN  13:41:14] Unauthorized table schema enumeration query executed.",
    ],
    mitigationLogs: [
      "[AEGION-AI 13:41:15] Neural WAF intercepted unrecognized AST syntax pattern.",
      "[AEGION-AI 13:41:16] Active database connection terminated; IP placed in global quarantine.",
      "[AEGION-AI 13:41:17] Automated virtual patch applied across all API endpoints.",
      "[RESOLVED  13:41:18] Threat quarantined. 0 rows exfiltrated. Virtual rule distributed to 42 POPs.",
    ],
  },
  {
    id: "ransomware",
    name: "Lateral Ransomware Spread",
    category: "Endpoint & Identity",
    severity: "CRITICAL",
    peakRps: "62 host ops/s",
    targetVector: "Internal VPC · Kubernetes Node Pool 'prod-worker-08'",
    initialLogs: [
      "[ALERT 13:41:20] Compromised service account token used from unexpected subnet.",
      "[TRACE 13:41:21] Suspicious PowerShell/bash process spawning high-frequency file read/renames.",
      "[WARN  13:41:22] Canary honeypot file '/var/data/.secret_vault' accessed.",
    ],
    mitigationLogs: [
      "[AEGION-AI 13:41:23] Honeypot trigger tripped! Immediate zero-trust microsegmentation engaged.",
      "[AEGION-AI 13:41:24] Pod 'prod-worker-08' network access severed; memory snapshot dumped to sandbox.",
      "[AEGION-AI 13:41:25] Revoked compromised IAM session across all cloud regions in 120ms.",
      "[RESOLVED  13:41:26] Lateral movement halted. Host remediated from golden image backup.",
    ],
  },
  {
    id: "phishing",
    name: "AI Deepfake Token Replay",
    category: "Identity & Access",
    severity: "HIGH",
    peakRps: "1 session",
    targetVector: "Okta SSO · C-Suite Executive Account",
    initialLogs: [
      "[ALERT 13:41:30] Session token generated with valid MFA from unusual device fingerprint.",
      "[TRACE 13:41:31] Telephony audio verification matched biometric baseline, but behavioral keystroke cadence failed.",
      "[WARN  13:41:32] Attempted access to privileged treasury wire transfer portal.",
    ],
    mitigationLogs: [
      "[AEGION-AI 13:41:33] Contextual risk engine flagged impossible travel velocity (London -> Singapore in 12m).",
      "[AEGION-AI 13:41:34] Step-up hardware FIDO2 key challenge enforced; attacker failed attestation.",
      "[AEGION-AI 13:41:35] Session invalidated; SOC security team notified via encrypted webhook.",
      "[RESOLVED  13:41:36] Account protected. Impersonation vector neutralized without executive disruption.",
    ],
  },
];

export function ThreatSimulator() {
  const [selectedVector, setSelectedVector] = useState<AttackVector>(ATTACK_VECTORS[0]!);
  const [status, setStatus] = useState<"ACTIVE_ATTACK" | "MITIGATING" | "PROTECTED">("ACTIVE_ATTACK");
  const [logs, setLogs] = useState<string[]>(ATTACK_VECTORS[0]!.initialLogs);

  useEffect(() => {
    setStatus("ACTIVE_ATTACK");
    setLogs(selectedVector.initialLogs);
  }, [selectedVector]);

  const handleMitigate = () => {
    setStatus("MITIGATING");
    let currentLogs = [...selectedVector.initialLogs];

    selectedVector.mitigationLogs.forEach((log, index) => {
      setTimeout(() => {
        currentLogs = [...currentLogs, log];
        setLogs([...currentLogs]);
        if (index === selectedVector.mitigationLogs.length - 1) {
          setStatus("PROTECTED");
        }
      }, (index + 1) * 600);
    });
  };

  const handleReset = () => {
    setStatus("ACTIVE_ATTACK");
    setLogs(selectedVector.initialLogs);
  };

  return (
    <section id="simulator" className="relative overflow-hidden border-t border-border py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="flex items-center gap-2 mb-3">
            <span className="grid h-6 w-6 place-items-center rounded-md bg-cyan/20 text-cyan">
              <Zap className="h-3.5 w-3.5" />
            </span>
            <p className="eyebrow">Interactive Live Playground</p>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Simulate a Real-Time Cyberattack
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Experience how Aegion's autonomous AI defense engine detects, isolates, and neutralizes advanced persistent threats in milliseconds.
          </p>
        </div>

        {/* Vector selector tabs */}
        <div className="mt-8 flex flex-wrap justify-center gap-2 sm:mt-12 sm:gap-3">
          {ATTACK_VECTORS.map((vec) => (
            <button
              key={vec.id}
              onClick={() => setSelectedVector(vec)}
              className={`flex items-center gap-2.5 rounded-xl border px-4 py-2.5 text-xs sm:text-sm font-medium transition-all ${
                selectedVector.id === vec.id
                  ? "border-primary bg-primary/10 text-primary-foreground shadow-glow"
                  : "border-border bg-card/40 text-muted-foreground hover:border-border/80 hover:text-foreground"
              }`}
            >
              <Flame className={`h-4 w-4 ${selectedVector.id === vec.id ? "text-cyan" : "text-muted-foreground"}`} />
              <span>{vec.name}</span>
              <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-muted/60 text-muted-foreground">
                {vec.category}
              </span>
            </button>
          ))}
        </div>

        {/* Interactive Console Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-6 lg:grid-cols-3">
          {/* Telemetry panel */}
          <div className="panel flex flex-col justify-between p-4 sm:p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                <span className="text-xs font-mono text-muted-foreground uppercase">Threat Status</span>
                {status === "ACTIVE_ATTACK" ? (
                  <Badge variant="destructive" className="animate-pulse gap-1 font-mono text-xs">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    UNDER ATTACK
                  </Badge>
                ) : status === "MITIGATING" ? (
                  <Badge className="bg-warning text-black gap-1 font-mono text-xs">
                    <Activity className="h-3.5 w-3.5 animate-spin" />
                    AI MITIGATING...
                  </Badge>
                ) : (
                  <Badge className="bg-success text-white gap-1 font-mono text-xs">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    THREAT CONTAINED
                  </Badge>
                )}
              </div>

              <div className="mt-6 space-y-4">
                <div>
                  <p className="text-xs text-muted-foreground font-mono">ATTACK VECTOR</p>
                  <p className="text-base font-semibold mt-1">{selectedVector.name}</p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground font-mono">TARGET SURFACE</p>
                  <p className="text-sm font-mono text-cyan mt-1 break-words">{selectedVector.targetVector}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="rounded-lg bg-surface/80 p-3 border border-border">
                    <p className="text-[11px] text-muted-foreground font-mono">PEAK TRAFFIC</p>
                    <p className="text-sm font-bold font-mono mt-1 text-foreground">
                      {status === "PROTECTED" ? "Normalized" : selectedVector.peakRps}
                    </p>
                  </div>
                  <div className="rounded-lg bg-surface/80 p-3 border border-border">
                    <p className="text-[11px] text-muted-foreground font-mono">AI LATENCY</p>
                    <p className="text-sm font-bold font-mono mt-1 text-success">
                      {status === "PROTECTED" ? "< 1.2ms" : "Calculating"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-border mt-6 flex flex-col gap-2">
              {status === "ACTIVE_ATTACK" ? (
                <Button
                  onClick={handleMitigate}
                  className="w-full gap-2 bg-gradient-accent text-white font-medium hover:opacity-95 shadow-glow"
                >
                  <Play className="h-4 w-4 fill-white" />
                  <span>Deploy Aegion AI Mitigation</span>
                </Button>
              ) : status === "MITIGATING" ? (
                <Button disabled className="w-full gap-2">
                  <Activity className="h-4 w-4 animate-spin text-cyan" />
                  <span>Remediating Threat Vectors...</span>
                </Button>
              ) : (
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="w-full gap-2 border-border hover:bg-surface"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Reset Attack Simulation</span>
                </Button>
              )}
            </div>
          </div>

          {/* Real-time terminal log viewer */}
          <div className="flex min-w-0 flex-col rounded-2xl border border-border bg-[#030712] p-3 font-mono text-xs shadow-2xl sm:p-5 lg:col-span-2">
            <div className="flex min-w-0 items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
                <span className="h-3 w-3 rounded-full bg-red-500/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
                <span className="h-3 w-3 rounded-full bg-green-500/80" />
                <span className="ml-1 min-w-0 truncate text-[10px] text-white/50 sm:ml-2 sm:text-[11px]">aegion-soc-telemetry-engine://v3.8.4</span>
              </div>
              <span className="shrink-0 text-[9px] font-semibold uppercase tracking-wider text-cyan sm:text-[10px]">Live Stream</span>
            </div>

            <div className="max-h-[320px] flex-1 space-y-2.5 overflow-auto py-4 font-mono">
              {logs.map((log, idx) => {
                const isAlert = log.includes("[ALERT");
                const isResolved = log.includes("[RESOLVED");
                const isAi = log.includes("[AEGION-AI");

                return (
                  <div
                    key={idx}
                    className={`break-words leading-relaxed transition-all ${
                      isAlert
                        ? "text-red-400 font-semibold"
                        : isResolved
                        ? "text-emerald-400 font-semibold bg-emerald-500/10 p-1.5 rounded"
                        : isAi
                        ? "text-cyan"
                        : "text-slate-300"
                    }`}
                  >
                    {log}
                  </div>
                );
              })}
              {status === "ACTIVE_ATTACK" && (
                <div className="text-red-400/80 animate-pulse flex items-center gap-1.5 pt-1">
                  <span className="inline-block h-2 w-2 rounded-full bg-red-500" />
                  <span>Awaiting automated countermeasure dispatch...</span>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2 border-t border-white/10 pt-3 text-[11px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
              <span className="flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5 text-cyan" />
                <span>Zero-Trust Runtime Active</span>
              </span>
              <span>Buffer: {logs.length} telemetry records</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
