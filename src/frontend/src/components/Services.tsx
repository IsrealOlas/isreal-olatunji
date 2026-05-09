import {
  ArrowRight,
  Bot,
  Lock,
  Monitor,
  Palette,
  Search,
  TrendingUp,
} from "lucide-react";
import { useRef } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const services = [
  {
    icon: <Bot className="w-6 h-6" />,
    title: "AI Consulting",
    description:
      "Strategic AI advisory and implementation services — integrating AI-powered tools into security operations, marketing automation, and business workflows for measurable impact.",
    color: "text-cyber-cyan",
    border: "hover:border-cyber-cyan/50",
  },
  {
    icon: <Monitor className="w-6 h-6" />,
    title: "SOC Monitoring",
    description:
      "24/7 Security Operations Center monitoring with SIEM tools, threat detection, alert triage, and real-time incident response.",
    color: "text-[oklch(0.62_0.25_295)]",
    border: "hover:border-[oklch(0.62_0.25_295/0.5)]",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Digital Marketing Strategy",
    description:
      "End-to-end digital marketing strategies that combine data analytics, content marketing, and paid campaigns for maximum ROI.",
    color: "text-cyber-orange",
    border: "hover:border-cyber-orange/50",
  },
  {
    icon: <Search className="w-6 h-6" />,
    title: "SEO Optimization",
    description:
      "Technical and content SEO audits, keyword strategy, backlink building, and performance tracking to dominate search rankings.",
    color: "text-cyber-cyan",
    border: "hover:border-cyber-cyan/50",
  },
  {
    icon: <Lock className="w-6 h-6" />,
    title: "Security Audits",
    description:
      "In-depth security architecture reviews, compliance assessments (ISO 27001, GDPR, PCI-DSS), and remediation roadmaps.",
    color: "text-[oklch(0.62_0.25_295)]",
    border: "hover:border-[oklch(0.62_0.25_295/0.5)]",
  },
  {
    icon: <Palette className="w-6 h-6" />,
    title: "Brand Development",
    description:
      "Building cohesive brand identities, positioning strategies, and growth marketing campaigns that resonate with target audiences.",
    color: "text-cyber-orange",
    border: "hover:border-cyber-orange/50",
  },
];

export function Services() {
  const ref = useRef<HTMLElement>(null);
  const revealed = useScrollReveal(ref);

  return (
    <section
      id="services"
      ref={ref}
      className={`py-20 section-reveal ${revealed ? "revealed" : ""}`}
      data-ocid="services.section"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-8 h-8 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center">
            <Lock className="w-4 h-4 text-cyber-cyan" />
          </div>
          <h2 className="text-2xl font-bold uppercase tracking-[0.15em] text-foreground">
            My <span className="text-cyber-cyan">Services</span>
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-cyber-cyan/30 to-transparent ml-4" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              data-ocid={`services.item.${i + 1}`}
              className={`card-cyber p-6 ${service.border} cursor-default`}
            >
              <div className={`${service.color} mb-4`}>{service.icon}</div>
              <h3 className="font-bold text-sm uppercase tracking-[0.1em] text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {service.description}
              </p>
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                data-ocid={`services.learn_more.button.${i + 1}`}
                className={`flex items-center gap-1 text-xs font-semibold uppercase tracking-wider ${service.color} hover:gap-2 transition-all`}
              >
                Learn More <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
