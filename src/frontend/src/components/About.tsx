import { Award, Briefcase, MapPin, User } from "lucide-react";
import { useRef } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

export function About() {
  const ref = useRef<HTMLElement>(null);
  const revealed = useScrollReveal(ref);

  return (
    <section
      id="about"
      ref={ref}
      className={`relative overflow-hidden py-20 section-reveal ${revealed ? "revealed" : ""}`}
      data-ocid="about.section"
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
            <User className="w-4 h-4 text-cyber-cyan" />
          </div>
          <h2 className="text-2xl font-bold uppercase tracking-[0.15em] text-foreground">
            About <span className="text-cyber-cyan">Me</span>
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-cyber-cyan/30 to-transparent ml-4" />
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Bio */}
          <div className="lg:col-span-3 card-cyber p-8">
            <p className="text-muted-foreground leading-relaxed mb-4">
              I'm{" "}
              <span className="text-foreground font-semibold">
                Isreal Olatunji
              </span>
              , a dual-domain professional operating at the intersection of
              <span className="text-cyber-cyan font-medium">
                {" "}
                cybersecurity engineering
              </span>{" "}
              and{" "}
              <span className="text-[oklch(0.62_0.25_295)] font-medium">
                digital marketing strategy
              </span>
              . Pursuing a BSc in Cybersecurity and holding certifications
              spanning CEH, CompTIA Security+, CISSP, and Google Digital
              Marketing, I bring a rare combination of technical depth and
              creative business thinking.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              On the security front, I specialize in{" "}
              <span className="text-cyber-cyan font-medium">AI consulting</span>
              , cloud red team operations, SOC monitoring, incident response,
              and building robust security architectures for enterprises. I
              leverage AI-powered tools to enhance threat detection, automate
              workflows, and deliver smarter security outcomes.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              On the marketing side, I craft data-driven campaigns that convert
              — leveraging SEO, SEM, content strategy, and analytics to deliver
              measurable growth. I believe the best digital strategies are both
              secure and scalable.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-cyber-cyan flex-shrink-0" />
                <span>Nigeria / Remote</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Briefcase className="w-4 h-4 text-cyber-cyan flex-shrink-0" />
                <span>Open to opportunities</span>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {[
              {
                value: "50+",
                label: "Projects Completed",
                icon: <Briefcase className="w-5 h-5" />,
                color: "text-cyber-cyan",
              },
              {
                value: "8+",
                label: "Certifications",
                icon: <Award className="w-5 h-5" />,
                color: "text-[oklch(0.62_0.25_295)]",
              },
              {
                value: "5+",
                label: "Years Experience",
                icon: <User className="w-5 h-5" />,
                color: "text-cyber-orange",
              },
              {
                value: "30+",
                label: "Clients Served",
                icon: <Briefcase className="w-5 h-5" />,
                color: "text-cyber-cyan",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="card-cyber p-6 flex flex-col items-center text-center"
              >
                <div className={`${stat.color} mb-3`}>{stat.icon}</div>
                <div className={`text-3xl font-black ${stat.color} mb-1`}>
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
