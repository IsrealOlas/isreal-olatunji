import { Award, GraduationCap } from "lucide-react";
import { useRef } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const timeline = [
  {
    year: "2023 – 2027",
    title: "BSc Cybersecurity",
    org: "Osun State University",
    type: "education",
    description:
      "Pursuing a degree focused on cloud security, threat intelligence, SOC operations, and defensive cyber strategies.",
  },
  {
    year: "2024",
    title: "Certified Ethical Hacker (CEH)",
    org: "EC-Council",
    type: "cert",
    description:
      "Advanced certification in ethical hacking methodologies — applied to cloud red team operations and threat simulation.",
  },
  {
    year: "2024",
    title: "Google Digital Marketing Certificate",
    org: "Google / Coursera",
    type: "cert",
    description:
      "Comprehensive digital marketing certification covering SEO, SEM, analytics, and social media marketing.",
  },
  {
    year: "2025",
    title: "CISSP (In Progress)",
    org: "(ISC)²",
    type: "cert",
    description:
      "Premier cybersecurity certification covering 8 security domains including risk management, cloud security, and cryptography.",
  },
  {
    year: "2026 – 2027",
    title: "CompTIA Security+ (Currently Pursuing)",
    org: "CompTIA",
    type: "cert",
    description:
      "Foundational security certification covering threats, vulnerabilities, and security architecture. Currently in active study.",
    inProgress: true,
  },
];

export function Education() {
  const ref = useRef<HTMLElement>(null);
  const revealed = useScrollReveal(ref);

  return (
    <section
      id="education"
      ref={ref}
      className={`relative overflow-hidden py-20 section-reveal ${revealed ? "revealed" : ""}`}
      data-ocid="education.section"
    >
      {/* Background image */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "url('/assets/wwemd-019d41f3-3d14-777d-840a-12912dea51a9.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      />
      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{ background: "rgba(5, 8, 20, 0.72)" }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-8 h-8 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center">
            <GraduationCap className="w-4 h-4 text-cyber-cyan" />
          </div>
          <h2 className="text-2xl font-bold uppercase tracking-[0.15em] text-foreground">
            Education & <span className="text-cyber-cyan">Certifications</span>
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-cyber-cyan/30 to-transparent ml-4" />
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyber-cyan/40 via-[oklch(0.62_0.25_295/0.4)] to-transparent" />

          <div className="space-y-8">
            {timeline.map((item, i) => (
              <div
                key={item.title}
                data-ocid={`education.item.${i + 1}`}
                className={`relative flex gap-8 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } pl-12 md:pl-0`}
              >
                {/* Node */}
                <div
                  className="absolute left-[9px] md:left-1/2 md:-translate-x-1/2 top-6 w-5 h-5 rounded-full border-2 flex items-center justify-center z-10"
                  style={{
                    background: "oklch(0.12 0.03 245)",
                    borderColor:
                      item.type === "cert"
                        ? "oklch(0.82 0.15 200)"
                        : "oklch(0.62 0.25 295)",
                    boxShadow:
                      item.type === "cert"
                        ? "0 0 10px oklch(0.82 0.15 200 / 0.5)"
                        : "0 0 10px oklch(0.62 0.25 295 / 0.5)",
                  }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{
                      background:
                        item.type === "cert"
                          ? "oklch(0.82 0.15 200)"
                          : "oklch(0.62 0.25 295)",
                    }}
                  />
                </div>

                {/* Card */}
                <div
                  className={`md:w-[calc(50%-2.5rem)] ${
                    i % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                  }`}
                >
                  <div className="card-cyber p-6">
                    <div className="flex items-start justify-between mb-2 gap-2">
                      <div className="flex items-center gap-2">
                        {item.type === "cert" ? (
                          <Award className="w-4 h-4 text-cyber-cyan" />
                        ) : (
                          <GraduationCap className="w-4 h-4 text-[oklch(0.62_0.25_295)]" />
                        )}
                        <span className="text-xs font-mono text-muted-foreground">
                          {item.year}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {(item as { inProgress?: boolean }).inProgress && (
                          <span className="text-[10px] px-2 py-0.5 rounded border text-cyber-orange border-cyber-orange/30 bg-cyber-orange/5 uppercase tracking-wider font-semibold">
                            In Progress
                          </span>
                        )}
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded border uppercase tracking-wider font-semibold ${
                            item.type === "cert"
                              ? "text-cyber-cyan border-cyber-cyan/30 bg-cyber-cyan/5"
                              : "text-[oklch(0.62_0.25_295)] border-[oklch(0.62_0.25_295/0.3)] bg-[oklch(0.62_0.25_295/0.05)]"
                          }`}
                        >
                          {item.type === "cert" ? "Certification" : "Degree"}
                        </span>
                      </div>
                    </div>
                    <h3 className="font-bold text-sm text-foreground mb-1">
                      {item.title}
                    </h3>
                    <p className="text-cyber-cyan text-xs font-medium mb-2">
                      {item.org}
                    </p>
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
