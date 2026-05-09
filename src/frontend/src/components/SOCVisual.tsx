import { Activity } from "lucide-react";
import { useRef } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

export function SOCVisual() {
  const ref = useRef<HTMLElement>(null);
  const revealed = useScrollReveal(ref);

  return (
    <section
      id="soc"
      ref={ref}
      className={`py-20 section-reveal ${revealed ? "revealed" : ""}`}
      data-ocid="soc.section"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-8 h-8 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center">
            <Activity className="w-4 h-4 text-cyber-cyan" />
          </div>
          <h2 className="text-2xl font-bold uppercase tracking-[0.15em] text-foreground">
            SOC & <span className="text-cyber-cyan">SIEM Operations</span>
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-cyber-cyan/30 to-transparent ml-4" />
        </div>

        <div className="card-cyber p-8 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(oklch(0.82 0.15 200) 1px, transparent 1px), linear-gradient(90deg, oklch(0.82 0.15 200) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 pulse-dot" />
                <span className="text-xs font-mono text-green-400">
                  SOC ONLINE
                </span>
              </div>
              <div className="text-xs font-mono text-muted-foreground">
                THREAT_LEVEL:{" "}
                <span className="text-cyber-orange">ELEVATED</span>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {[
                {
                  label: "THREATS",
                  sub: "Detection Sources",
                  items: [
                    "Network Traffic",
                    "Endpoint Logs",
                    "Email Threats",
                    "Intrusion Attempts",
                  ],
                  color: "text-red-400",
                  borderColor: "border-red-400/30",
                  bg: "bg-red-400/5",
                  icon: "⚠",
                },
                {
                  label: "DETECTION",
                  sub: "SIEM Analysis",
                  items: [
                    "Splunk SIEM",
                    "Rule Correlation",
                    "Behavioral AI",
                    "Threat Intel",
                  ],
                  color: "text-cyber-orange",
                  borderColor: "border-cyber-orange/30",
                  bg: "bg-cyber-orange/5",
                  icon: "🔍",
                },
                {
                  label: "ANALYSIS",
                  sub: "SOC Team",
                  items: [
                    "Alert Triage",
                    "Forensics",
                    "Log Analysis",
                    "Risk Scoring",
                  ],
                  color: "text-cyber-cyan",
                  borderColor: "border-cyber-cyan/30",
                  bg: "bg-cyber-cyan/5",
                  icon: "🛡",
                },
                {
                  label: "RESPONSE",
                  sub: "Incident Management",
                  items: [
                    "Containment",
                    "Eradication",
                    "Recovery",
                    "Post-Incident",
                  ],
                  color: "text-[oklch(0.62_0.25_295)]",
                  borderColor: "border-[oklch(0.62_0.25_295/0.3)]",
                  bg: "bg-[oklch(0.62_0.25_295/0.05)]",
                  icon: "✓",
                },
              ].map((stage, i) => (
                <div
                  key={stage.label}
                  className="flex items-center gap-4 flex-1 min-w-0"
                >
                  <div
                    className={`flex-1 rounded-xl border ${stage.borderColor} ${stage.bg} p-4 min-w-0`}
                  >
                    <div className={`text-lg mb-1 ${stage.color}`}>
                      {stage.icon}
                    </div>
                    <div
                      className={`text-xs font-bold uppercase tracking-wider ${stage.color} mb-1`}
                    >
                      {stage.label}
                    </div>
                    <div className="text-[10px] text-muted-foreground mb-3">
                      {stage.sub}
                    </div>
                    <ul className="space-y-1">
                      {stage.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-1.5 text-[10px] text-muted-foreground"
                        >
                          <span className="w-1 h-1 rounded-full flex-shrink-0 bg-current opacity-60" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {i < 3 && (
                    <div className="hidden md:flex flex-col items-center gap-1 flex-shrink-0">
                      <div
                        className="w-6 h-px"
                        style={{
                          background:
                            "linear-gradient(90deg, oklch(0.82 0.15 200), oklch(0.62 0.25 295))",
                        }}
                      />
                      <svg
                        width="8"
                        height="8"
                        viewBox="0 0 8 8"
                        aria-hidden="true"
                      >
                        <path d="M0 4L6 0L6 8Z" fill="oklch(0.62 0.25 295)" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Alerts Today", value: "247", color: "text-red-400" },
                {
                  label: "Investigated",
                  value: "231",
                  color: "text-cyber-orange",
                },
                { label: "Resolved", value: "218", color: "text-cyber-cyan" },
                {
                  label: "MTTR (min)",
                  value: "14",
                  color: "text-[oklch(0.62_0.25_295)]",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-[oklch(0.10_0.025_245)] rounded-lg border border-[oklch(0.22_0.02_245)] p-4 text-center"
                >
                  <div
                    className={`text-2xl font-black font-mono ${stat.color}`}
                  >
                    {stat.value}
                  </div>
                  <div className="text-[10px] text-muted-foreground uppercase tracking-wider mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
