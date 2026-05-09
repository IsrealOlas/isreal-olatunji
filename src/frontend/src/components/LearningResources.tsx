import { BookOpen, Network, Target } from "lucide-react";
import { useRef, useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

interface ResourceCardProps {
  title: string;
  description: string;
  cta: string;
  href: string;
  icon: React.ReactNode;
  glowOklch: string;
  iconColorClass: string;
  ctaColorClass: string;
  ocid: string;
}

function ResourceCard({
  title,
  description,
  cta,
  href,
  icon,
  glowOklch,
  iconColorClass,
  ctaColorClass,
  ocid,
}: ResourceCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-ocid={ocid}
      className="card-cyber p-8 flex flex-col gap-5 transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 hover:border-cyber-cyan/40 cursor-pointer"
      style={{
        boxShadow: hovered
          ? `0 0 32px oklch(${glowOklch} / 0.2), 0 8px 32px oklch(${glowOklch} / 0.1)`
          : undefined,
        transition:
          "box-shadow 0.3s ease, transform 0.3s ease, border-color 0.3s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Icon */}
      <div
        className={`${iconColorClass} transition-transform duration-300`}
        style={{ transform: hovered ? "scale(1.1)" : "scale(1)" }}
      >
        {icon}
      </div>

      {/* Text */}
      <div className="flex-1">
        <h3 className="font-bold text-lg text-foreground mb-2 uppercase tracking-[0.08em]">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {description}
        </p>
      </div>

      {/* CTA */}
      <div
        className={`flex items-center gap-2 text-sm font-semibold uppercase tracking-wider ${ctaColorClass}`}
      >
        {cta}
      </div>
    </a>
  );
}

export function LearningResources() {
  const ref = useRef<HTMLElement>(null);
  const revealed = useScrollReveal(ref);

  return (
    <section
      id="learning"
      ref={ref}
      className={`py-20 section-reveal ${revealed ? "revealed" : ""}`}
      data-ocid="learning.section"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-8 h-8 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center">
            <BookOpen className="w-4 h-4 text-cyber-cyan" />
          </div>
          <h2 className="text-2xl font-bold uppercase tracking-[0.15em] text-foreground">
            Learn & Practice{" "}
            <span className="text-cyber-cyan">Cybersecurity</span>
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-cyber-cyan/30 to-transparent ml-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ResourceCard
            title="TryHackMe"
            description="Hands-on cybersecurity labs and learning paths for all skill levels. Practice real attack and defence techniques in a safe, guided environment."
            cta="Start Learning →"
            href="https://tryhackme.com"
            icon={<Target className="w-12 h-12" />}
            glowOklch="0.7 0.2 140"
            iconColorClass="text-[oklch(0.7_0.2_140)]"
            ctaColorClass="text-[oklch(0.7_0.2_140)]"
            ocid="learning.tryhackme.link"
          />
          <ResourceCard
            title="Cisco Networking Academy"
            description="Professional courses in networking, cybersecurity, and IT fundamentals. Industry-recognised certifications from the world's leading networking company."
            cta="Explore Courses →"
            href="https://www.netacad.com"
            icon={<Network className="w-12 h-12" />}
            glowOklch="0.82 0.15 200"
            iconColorClass="text-cyber-cyan"
            ctaColorClass="text-cyber-cyan"
            ocid="learning.cisco.link"
          />
        </div>
      </div>
    </section>
  );
}
