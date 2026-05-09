import { ChevronDown, Download, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { CVModal } from "./CVModal";

const roles = [
  "Cybersecurity Engineer",
  "Digital Growth Marketer",
  "SOC Analyst",
  "AI Consultant",
  "SEO Strategist",
];

const profileImages = [
  "/assets/generated/profile-office.dim_600x600.jpg",
  "/assets/generated/profile-bokeh.dim_600x600.jpg",
  "/assets/generated/profile-urban.dim_600x600.jpg",
  "/assets/generated/profile-studio.dim_600x600.jpg",
];

export function Hero() {
  const [displayText, setDisplayText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [profileImgIndex, setProfileImgIndex] = useState(0);
  const [profileFading, setProfileFading] = useState(false);

  useEffect(() => {
    setRevealed(true);
  }, []);

  // Cycle profile image every 5 seconds with a crossfade
  useEffect(() => {
    const interval = setInterval(() => {
      setProfileFading(true);
      setTimeout(() => {
        setProfileImgIndex((i) => (i + 1) % profileImages.length);
        setProfileFading(false);
      }, 600);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const current = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < current.length) {
            setDisplayText(current.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 1800);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(displayText.slice(0, -1));
          } else {
            setIsDeleting(false);
            setRoleIndex((i) => (i + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 80,
    );
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section
        id="home"
        className="relative min-h-screen flex items-center overflow-hidden"
        data-ocid="hero.section"
      >
        {/* Background image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-bg-cyber.dim_1920x1080.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
        />
        {/* Dark overlay */}
        <div
          className="absolute inset-0"
          style={{ background: "rgba(5, 8, 20, 0.65)" }}
        />

        {/* Grid + glow orbs */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: `
              linear-gradient(oklch(0.82 0.15 200) 1px, transparent 1px),
              linear-gradient(90deg, oklch(0.82 0.15 200) 1px, transparent 1px)
            `,
              backgroundSize: "60px 60px",
            }}
          />
          <div
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px] opacity-10"
            style={{ background: "oklch(0.82 0.15 200)" }}
          />
          <div
            className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-[100px] opacity-10"
            style={{ background: "oklch(0.62 0.25 295)" }}
          />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-28 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div
              className={`transition-all duration-700 ${
                revealed
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/5 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-cyan pulse-dot" />
                <span className="text-xs font-mono tracking-widest text-cyber-cyan uppercase">
                  Available for Work
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.05] mb-4">
                <span className="text-foreground">Isreal</span>
                <br />
                <span className="text-gradient-cyan-purple">Olatunji</span>
              </h1>

              <div className="text-lg md:text-xl font-bold uppercase tracking-[0.08em] text-muted-foreground mb-2">
                <span className="text-cyber-cyan">&gt;</span>{" "}
                <span className="text-foreground">{displayText}</span>
                <span className="blink-cursor text-cyber-cyan">|</span>
              </div>

              <p className="text-muted-foreground text-base leading-relaxed mb-8 max-w-lg">
                Bridging the gap between{" "}
                <span className="text-cyber-cyan font-medium">
                  digital security
                </span>{" "}
                and{" "}
                <span className="text-[oklch(0.62_0.25_295)] font-medium">
                  growth marketing
                </span>
                . Protecting systems, amplifying brands, and driving measurable
                results.
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <button
                  type="button"
                  data-ocid="hero.hire_me.button"
                  onClick={() =>
                    document
                      .getElementById("contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className="btn-cyan px-6 py-3 rounded-lg font-semibold text-sm uppercase tracking-[0.1em] flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  Hire Me
                </button>
                <button
                  type="button"
                  data-ocid="hero.view_cv.button"
                  onClick={() => setCvOpen(true)}
                  className="btn-purple px-6 py-3 rounded-lg font-semibold text-sm uppercase tracking-[0.1em] flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  View CV
                </button>
              </div>

              <div className="flex gap-8">
                {[
                  { value: "50+", label: "Projects" },
                  { value: "8+", label: "Certifications" },
                  { value: "5+", label: "Years Exp." },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-2xl font-black text-gradient-cyan-purple">
                      {stat.value}
                    </div>
                    <div className="text-xs tracking-widest uppercase text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className={`flex justify-center lg:justify-end transition-all duration-700 delay-200 ${
                revealed
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="relative">
                <div
                  className="absolute inset-[-3px] rounded-2xl"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.82 0.15 200), oklch(0.62 0.25 295), oklch(0.75 0.2 350))",
                    filter: "blur(1px)",
                  }}
                />
                <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden border border-cyber-cyan/20">
                  <img
                    src={profileImages[profileImgIndex]}
                    alt="Isreal Olatunji"
                    className="w-full h-full object-cover"
                    style={{
                      opacity: profileFading ? 0 : 1,
                      transition: "opacity 0.6s ease-in-out",
                    }}
                  />
                  {/* Dot indicators */}
                  <div className="absolute top-3 right-3 flex gap-1.5">
                    {profileImages.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => {
                          setProfileFading(true);
                          setTimeout(() => {
                            setProfileImgIndex(i);
                            setProfileFading(false);
                          }, 300);
                        }}
                        className="w-1.5 h-1.5 rounded-full transition-all"
                        style={{
                          background:
                            i === profileImgIndex
                              ? "oklch(0.82 0.15 200)"
                              : "rgba(255,255,255,0.35)",
                          transform:
                            i === profileImgIndex ? "scale(1.4)" : "scale(1)",
                        }}
                      />
                    ))}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 bg-[oklch(0.09_0.025_245/0.9)] backdrop-blur-sm rounded-lg p-3 border border-[oklch(0.24_0.02_245)]">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-cyber-cyan pulse-dot" />
                      <span className="text-xs font-mono text-cyber-cyan">
                        SECURITY_STATUS: ACTIVE
                      </span>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 border-t-2 border-r-2 border-cyber-cyan/60 rounded-tr" />
                <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-2 border-l-2 border-[oklch(0.62_0.25_295/0.6)] rounded-bl" />
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={scrollToAbout}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-cyber-cyan transition-colors animate-bounce"
          data-ocid="hero.scroll.button"
        >
          <ChevronDown className="w-6 h-6" />
        </button>
      </section>

      <CVModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </>
  );
}
