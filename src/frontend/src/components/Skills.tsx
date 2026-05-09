import { Shield, TrendingUp } from "lucide-react";
import { useRef } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const cyberSkills = [
  { name: "Network Security", pct: 95 },
  { name: "Cloud Red Team Ops", pct: 90 },
  { name: "SIEM / SOC", pct: 88 },
  { name: "Incident Response", pct: 85 },
  { name: "Cryptography", pct: 80 },
];

const marketingSkills = [
  { name: "SEO / SEM", pct: 92 },
  { name: "Social Media Marketing", pct: 90 },
  { name: "Content Strategy", pct: 88 },
  { name: "Analytics & Data", pct: 85 },
  { name: "Email Marketing", pct: 82 },
];

function SkillBar({
  name,
  pct,
  isCyber,
}: { name: string; pct: number; isCyber: boolean }) {
  return (
    <div className="mb-5">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm text-foreground font-medium">{name}</span>
        <span
          className={`text-xs font-bold font-mono ${isCyber ? "text-cyber-cyan" : "text-cyber-orange"}`}
        >
          {pct}%
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-[oklch(0.20_0.03_245)] overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: `${pct}%`,
            background: isCyber
              ? "linear-gradient(90deg, oklch(0.82 0.15 200), oklch(0.72 0.18 200))"
              : "linear-gradient(90deg, oklch(0.72 0.18 75), oklch(0.82 0.15 75))",
          }}
        />
      </div>
    </div>
  );
}

export function Skills() {
  const ref = useRef<HTMLElement>(null);
  const revealed = useScrollReveal(ref);

  return (
    <section
      id="skills"
      ref={ref}
      className={`relative overflow-hidden py-20 section-reveal ${revealed ? "revealed" : ""}`}
      data-ocid="skills.section"
    >
      {/* Background image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "url('/assets/7lz0h-019d41f3-3c34-7027-a65a-f2c68c36ddce.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      />
      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "rgba(5, 8, 20, 0.78)" }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-8 h-8 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center">
            <Shield className="w-4 h-4 text-cyber-cyan" />
          </div>
          <h2 className="text-2xl font-bold uppercase tracking-[0.15em] text-foreground">
            Technical <span className="text-cyber-cyan">Skills</span>
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-cyber-cyan/30 to-transparent ml-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="card-cyber p-8">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-5 h-5 text-cyber-cyan" />
              <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-cyber-cyan">
                Cybersecurity
              </h3>
            </div>
            {cyberSkills.map((skill) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                pct={skill.pct}
                isCyber={true}
              />
            ))}
          </div>

          <div className="card-cyber p-8">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-5 h-5 text-cyber-orange" />
              <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-cyber-orange">
                Digital Marketing
              </h3>
            </div>
            {marketingSkills.map((skill) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                pct={skill.pct}
                isCyber={false}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
