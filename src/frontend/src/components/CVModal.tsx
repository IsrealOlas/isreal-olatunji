import {
  Award,
  Briefcase,
  Code2,
  Download,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  User,
  X,
} from "lucide-react";
import { useEffect } from "react";

interface CVModalProps {
  open: boolean;
  onClose: () => void;
}

const skills = [
  "Cybersecurity",
  "Cloud Security",
  "SOC / SIEM",
  "Penetration Testing",
  "React",
  "Python",
  "C Programming",
  "Project Management",
  "Model Development",
  "AI Consulting",
  "Collaboration",
  "Innovation Strategies",
];

export function CVModal({ open, onClose }: CVModalProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      style={{ background: "oklch(0.04 0.02 245 / 0.92)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      role="presentation"
    >
      {/* Panel */}
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border"
        style={{
          background: "oklch(0.09 0.025 245)",
          borderColor: "oklch(0.82 0.15 200 / 0.25)",
          boxShadow:
            "0 0 60px oklch(0.82 0.15 200 / 0.12), 0 0 120px oklch(0.62 0.25 295 / 0.08)",
        }}
      >
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 z-10 p-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors"
          style={{ background: "oklch(0.14 0.03 245)" }}
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div
          className="relative px-8 pt-8 pb-6 border-b"
          style={{ borderColor: "oklch(0.82 0.15 200 / 0.12)" }}
        >
          <div className="flex items-start gap-6">
            <div
              className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border"
              style={{ borderColor: "oklch(0.82 0.15 200 / 0.4)" }}
            >
              <img
                src="/assets/generated/profile-cyber-bg.dim_400x400.jpg"
                alt="Isreal Olatunji"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h2
                className="text-2xl font-black uppercase tracking-tight"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.82 0.15 200), oklch(0.62 0.25 295))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Isreal Olatunji
              </h2>
              <p
                className="text-sm font-semibold tracking-wide mt-0.5"
                style={{ color: "oklch(0.72 0.10 200)" }}
              >
                Cybersecurity Specialist · Cloud Security Engineer · AI
                Consultant
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-1 mt-2">
                {[
                  {
                    icon: <MapPin className="w-3 h-3" />,
                    text: "Osun, Nigeria",
                  },
                  {
                    icon: <Phone className="w-3 h-3" />,
                    text: "+234 816-867-8573",
                  },
                  {
                    icon: <Mail className="w-3 h-3" />,
                    text: "Isrealolas2580@gmail.com",
                  },
                ].map((c) => (
                  <span
                    key={c.text}
                    className="flex items-center gap-1 text-xs text-muted-foreground"
                  >
                    {c.icon} {c.text}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Download button */}
          <a
            href="/assets/resume_osun-019d419b-bd6a-70fb-ac97-73d6ea0eba1a.docx"
            download="Isreal_Olatunji_CV.docx"
            className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-widest transition-all"
            style={{
              background: "oklch(0.82 0.15 200 / 0.12)",
              color: "oklch(0.82 0.15 200)",
              border: "1px solid oklch(0.82 0.15 200 / 0.3)",
            }}
          >
            <Download className="w-3.5 h-3.5" />
            Download CV
          </a>
        </div>

        {/* Body */}
        <div className="px-8 py-6 space-y-7">
          {/* Summary */}
          <Section icon={<User className="w-4 h-4" />} title="Summary">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Dynamic professional with over 3 years of experience in
              cybersecurity and technical engineering. Proficient in React,
              Python, and C. Demonstrated success in leading cross-functional
              teams and managing complex security projects, ensuring timely
              delivery and high-quality outcomes. Leveraging expertise in AI and
              engineering management to drive innovation and operational
              excellence.
            </p>
          </Section>

          {/* Work Experience */}
          <Section
            icon={<Briefcase className="w-4 h-4" />}
            title="Work Experience"
          >
            <div className="space-y-4">
              <ExperienceItem
                period="March 2019 – Present"
                title="CEO & Cybersecurity Specialist"
                company="Cyberworld Enterprise"
                location="Osun, Nigeria"
                bullets={[
                  "Spearheaded integration of cybersecurity protocols into project workflows, enhancing overall security posture.",
                  "Orchestrated cross-functional teams to deliver cybersecurity initiatives on time and within budget, improving project efficiency by 20%.",
                  "Evaluated existing security measures and instituted enhancements that reduced vulnerabilities by 30%.",
                  "Tech stack: React, Python, C — delivering data entry, education, and consulting services.",
                ]}
              />
            </div>
          </Section>

          {/* Education */}
          <Section
            icon={<GraduationCap className="w-4 h-4" />}
            title="Education"
          >
            <div
              className="rounded-xl p-4 border"
              style={{
                background: "oklch(0.12 0.025 245)",
                borderColor: "oklch(0.62 0.25 295 / 0.2)",
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-foreground">
                    Bachelor's Degree — Cybersecurity & Cloud Engineering
                  </p>
                  <p
                    className="text-xs mt-0.5"
                    style={{ color: "oklch(0.72 0.10 200)" }}
                  >
                    Osun State University, Osogbo · Osun, Nigeria
                  </p>
                </div>
                <span
                  className="text-xs font-mono px-2 py-0.5 rounded flex-shrink-0"
                  style={{
                    background: "oklch(0.62 0.25 295 / 0.15)",
                    color: "oklch(0.75 0.18 295)",
                  }}
                >
                  2023 – 2027
                </span>
              </div>
            </div>
          </Section>

          {/* Skills */}
          <Section icon={<Code2 className="w-4 h-4" />} title="Skills">
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 rounded-full text-xs font-semibold"
                  style={{
                    background: "oklch(0.82 0.15 200 / 0.08)",
                    color: "oklch(0.82 0.15 200)",
                    border: "1px solid oklch(0.82 0.15 200 / 0.2)",
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </Section>

          {/* Certifications note */}
          <Section icon={<Award className="w-4 h-4" />} title="Certifications">
            <p className="text-sm text-muted-foreground">
              8+ professional certifications across cybersecurity, cloud
              platforms, and digital marketing disciplines.
            </p>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <span style={{ color: "oklch(0.82 0.15 200)" }}>{icon}</span>
        <h3
          className="text-xs font-bold uppercase tracking-widest"
          style={{ color: "oklch(0.82 0.15 200)" }}
        >
          {title}
        </h3>
        <div
          className="flex-1 h-px"
          style={{ background: "oklch(0.82 0.15 200 / 0.15)" }}
        />
      </div>
      {children}
    </div>
  );
}

function ExperienceItem({
  period,
  title,
  company,
  location,
  bullets,
}: {
  period: string;
  title: string;
  company: string;
  location: string;
  bullets: string[];
}) {
  return (
    <div
      className="rounded-xl p-4 border"
      style={{
        background: "oklch(0.12 0.025 245)",
        borderColor: "oklch(0.82 0.15 200 / 0.15)",
      }}
    >
      <div className="flex items-start justify-between gap-4 mb-2">
        <div>
          <p className="text-sm font-bold text-foreground">{title}</p>
          <p
            className="text-xs mt-0.5"
            style={{ color: "oklch(0.72 0.10 200)" }}
          >
            {company} · {location}
          </p>
        </div>
        <span
          className="text-xs font-mono px-2 py-0.5 rounded flex-shrink-0"
          style={{
            background: "oklch(0.82 0.15 200 / 0.1)",
            color: "oklch(0.72 0.14 200)",
          }}
        >
          {period}
        </span>
      </div>
      <ul className="space-y-1">
        {bullets.map((b) => (
          <li
            key={b}
            className="flex items-start gap-2 text-xs text-muted-foreground"
          >
            <span
              className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0"
              style={{ background: "oklch(0.82 0.15 200)" }}
            />
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}
