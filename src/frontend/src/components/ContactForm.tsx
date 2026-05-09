import { AlertCircle, CheckCircle, Loader2, Mail, Send } from "lucide-react";
import { useRef, useState } from "react";
import { useScrollReveal } from "../hooks/useScrollReveal";

// ---- Inline SVG Icons ----
function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-6 h-6"
      aria-hidden="true"
    >
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c.958.004 1.924.13 2.828.376 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-6 h-6"
      aria-hidden="true"
    >
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-6 h-6"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.742l7.735-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-6 h-6"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function DiscordIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-6 h-6"
      aria-hidden="true"
    >
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.102 18.08.116 18.1.134 18.113a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

// ---- Social Card ----
interface SocialCardData {
  label: string;
  icon: React.ReactNode;
  glowOklch: string;
  colorClass: string;
  href?: string;
  newTab?: boolean;
  isDiscord?: boolean;
  ocid: string;
}

const SOCIAL_CARDS: SocialCardData[] = [
  {
    label: "GitHub",
    icon: <GitHubIcon />,
    glowOklch: "0.82 0.15 200",
    colorClass: "text-foreground",
    href: "https://github.com/Isrealolas",
    newTab: true,
    ocid: "contact.github.link",
  },
  {
    label: "Email",
    icon: <Mail className="w-6 h-6" />,
    glowOklch: "0.82 0.15 200",
    colorClass: "text-cyber-cyan",
    href: "mailto:Isreallevis2@gmail.com",
    ocid: "contact.email.link",
  },
  {
    label: "Telegram",
    icon: <TelegramIcon />,
    glowOklch: "0.6 0.2 220",
    colorClass: "text-[oklch(0.6_0.2_220)]",
    href: "https://t.me/Isreal_Levis",
    newTab: true,
    ocid: "contact.telegram.link",
  },
  {
    label: "Twitter / X",
    icon: <XIcon />,
    glowOklch: "0.82 0.15 200",
    colorClass: "text-foreground",
    href: "https://x.com/isreal_levis",
    newTab: true,
    ocid: "contact.twitter.link",
  },
  {
    label: "LinkedIn",
    icon: <LinkedInIcon />,
    glowOklch: "0.6 0.2 240",
    colorClass: "text-[oklch(0.6_0.2_240)]",
    href: "https://www.linkedin.com/in/isreal-holax-7b43723bb",
    newTab: true,
    ocid: "contact.linkedin.link",
  },
  {
    label: "Discord",
    icon: <DiscordIcon />,
    glowOklch: "0.62 0.25 295",
    colorClass: "text-[oklch(0.62_0.25_295)]",
    isDiscord: true,
    ocid: "contact.discord.button",
  },
];

function SocialCard({ card }: { card: SocialCardData }) {
  const [hovered, setHovered] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleDiscordClick = () => {
    navigator.clipboard
      .writeText("carrie08570")
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  };

  const cardClass =
    "group relative card-cyber p-4 flex flex-col items-center gap-2 cursor-pointer transition-all duration-200 hover:scale-105 hover:border-cyber-cyan/40";

  const cardStyle: React.CSSProperties = {
    boxShadow: hovered ? `0 0 20px oklch(${card.glowOklch} / 0.3)` : undefined,
    transition:
      "box-shadow 0.2s ease, transform 0.2s ease, border-color 0.2s ease",
  };

  const inner = (
    <>
      <div
        className={`${card.colorClass} transition-transform duration-200 group-hover:scale-110`}
      >
        {card.icon}
      </div>
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground group-hover:text-foreground transition-colors text-center leading-tight">
        {card.label}
      </span>
      {card.isDiscord && (
        <span className="text-[9px] text-muted-foreground/50 font-mono tracking-wide">
          carrie08570
        </span>
      )}
      {card.isDiscord && copied && (
        <span
          className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] bg-cyber-cyan text-background px-2 py-1 rounded font-semibold whitespace-nowrap z-20 pointer-events-none"
          style={{ boxShadow: "0 0 12px oklch(0.82 0.15 200 / 0.5)" }}
        >
          Copied!
        </span>
      )}
    </>
  );

  if (card.isDiscord) {
    return (
      <button
        type="button"
        data-ocid={card.ocid}
        className={`${cardClass} w-full bg-transparent border-0`}
        style={cardStyle}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={handleDiscordClick}
      >
        {inner}
      </button>
    );
  }

  return (
    <a
      href={card.href}
      target={card.newTab ? "_blank" : undefined}
      rel={card.newTab ? "noopener noreferrer" : undefined}
      data-ocid={card.ocid}
      className={cardClass}
      style={cardStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {inner}
    </a>
  );
}

// ---- Main Component ----
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function sendViaEmailJS(params: {
  from_name: string;
  from_email: string;
  subject: string;
  message: string;
}) {
  const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: "service_7r66qmv",
      template_id: "template_x5v11op",
      user_id: "83DcK7WnKM-ih6gz1",
      template_params: params,
    }),
  });
  if (!res.ok) throw new Error("EmailJS request failed");
}

export function ContactForm() {
  const sectionRef = useRef<HTMLElement>(null);
  const revealed = useScrollReveal(sectionRef);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isPending, setIsPending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [emailError, setEmailError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!EMAIL_REGEX.test(form.email)) {
      setEmailError("Please enter a valid email address");
      return;
    }
    setEmailError("");
    setStatus("idle");
    setIsPending(true);
    try {
      await sendViaEmailJS({
        from_name: form.name,
        from_email: form.email,
        subject: form.subject,
        message: form.message,
      });
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`relative overflow-hidden py-20 section-reveal ${revealed ? "revealed" : ""}`}
      data-ocid="contact.section"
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
            <Mail className="w-4 h-4 text-cyber-cyan" />
          </div>
          <h2 className="text-2xl font-bold uppercase tracking-[0.15em] text-foreground">
            Get In <span className="text-cyber-cyan">Touch</span>
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-cyber-cyan/30 to-transparent ml-4" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Social icon cards + quote */}
          <div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Ready to secure your cloud infrastructure or amplify your digital
              presence? Connect with me on any platform below.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
              {SOCIAL_CARDS.map((card) => (
                <SocialCard key={card.label} card={card} />
              ))}
            </div>

            <div className="p-5 card-cyber border-l-2 border-l-cyber-cyan">
              <p className="text-sm text-muted-foreground italic">
                &ldquo;Security and growth aren&apos;t opposing forces —
                they&apos;re complementary pillars of a resilient digital
                strategy.&rdquo;
              </p>
              <p className="text-xs text-cyber-cyan mt-2 font-semibold">
                — Isreal Olatunji
              </p>
            </div>
          </div>

          {/* Right: Contact form or success state */}
          {status === "success" ? (
            <div
              className="card-cyber p-8 flex flex-col items-center justify-center text-center"
              style={{ minHeight: "300px" }}
              data-ocid="contact.success_state"
            >
              <div className="mb-5 flex items-center justify-center w-20 h-20 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/5">
                <Mail className="w-10 h-10 text-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Message Received!
              </h3>
              <p className="text-muted-foreground text-sm mb-8 max-w-xs">
                We&apos;ll get back to you as soon as possible.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                data-ocid="contact.secondary_button"
                className="px-6 py-2 rounded-lg border border-amber-500/70 bg-transparent text-foreground text-sm font-semibold hover:bg-amber-500/10 transition-colors duration-200"
              >
                Send Another
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="card-cyber p-8"
              data-ocid="contact.dialog"
            >
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="text-xs uppercase tracking-wider text-muted-foreground block mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="from_name"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    required
                    placeholder="Your name"
                    data-ocid="contact.input"
                    className="w-full bg-[oklch(0.10_0.025_245)] border border-[oklch(0.24_0.02_245)] rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-cyber-cyan/60 focus:ring-1 focus:ring-cyber-cyan/30 transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="text-xs uppercase tracking-wider text-muted-foreground block mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="from_email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((prev) => ({ ...prev, email: val }));
                      setEmailError(
                        val && !EMAIL_REGEX.test(val)
                          ? "Please enter a valid email address"
                          : "",
                      );
                    }}
                    required
                    placeholder="your@email.com"
                    data-ocid="contact.email.input"
                    className={`w-full bg-[oklch(0.10_0.025_245)] border rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 transition-colors ${
                      emailError
                        ? "border-red-500/60 focus:border-red-500/60 focus:ring-red-500/30"
                        : "border-[oklch(0.24_0.02_245)] focus:border-cyber-cyan/60 focus:ring-cyber-cyan/30"
                    }`}
                  />
                  {emailError && (
                    <p
                      className="text-red-400 text-[11px] mt-1"
                      data-ocid="contact.email.error_state"
                    >
                      {emailError}
                    </p>
                  )}
                </div>
              </div>

              <div className="mb-4">
                <label
                  htmlFor="contact-subject"
                  className="text-xs uppercase tracking-wider text-muted-foreground block mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  value={form.subject}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  required
                  placeholder="Cloud security audit / Marketing consultation..."
                  className="w-full bg-[oklch(0.10_0.025_245)] border border-[oklch(0.24_0.02_245)] rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-cyber-cyan/60 focus:ring-1 focus:ring-cyber-cyan/30 transition-colors"
                />
              </div>

              <div className="mb-6">
                <label
                  htmlFor="contact-message"
                  className="text-xs uppercase tracking-wider text-muted-foreground block mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  data-ocid="contact.textarea"
                  className="w-full bg-[oklch(0.10_0.025_245)] border border-[oklch(0.24_0.02_245)] rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-cyber-cyan/60 focus:ring-1 focus:ring-cyber-cyan/30 transition-colors resize-none"
                />
              </div>

              {status === "error" && (
                <div
                  className="flex items-start gap-2 text-red-400 text-sm mb-4 p-3 rounded-lg bg-red-400/5 border border-red-400/20"
                  data-ocid="contact.error_state"
                >
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>
                    Failed to send. Please try again or email directly:{" "}
                    <a
                      href="mailto:Isreallevis2@gmail.com"
                      className="underline hover:text-red-300 transition-colors"
                    >
                      Isreallevis2@gmail.com
                    </a>
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={isPending}
                data-ocid="contact.submit_button"
                className="btn-gradient w-full py-3 rounded-lg text-sm font-semibold uppercase tracking-[0.12em] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
