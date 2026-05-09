import { Shield } from "lucide-react";
import { SiGithub, SiLinkedin, SiX } from "react-icons/si";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      className="border-t border-[oklch(0.24_0.02_245)] py-10 mt-8"
      data-ocid="footer.section"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center">
              <Shield className="w-4 h-4 text-cyber-cyan" />
            </div>
            <div>
              <div className="font-bold text-sm tracking-[0.15em] text-foreground uppercase">
                Isreal Olatunji
              </div>
              <div className="text-[10px] tracking-[0.2em] text-cyber-cyan font-mono">
                {"// CYBER + DIGITAL"}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {[
              {
                href: "https://linkedin.com",
                icon: <SiLinkedin className="w-4 h-4" />,
                label: "LinkedIn",
              },
              {
                href: "https://github.com",
                icon: <SiGithub className="w-4 h-4" />,
                label: "GitHub",
              },
              {
                href: "https://x.com",
                icon: <SiX className="w-4 h-4" />,
                label: "X",
              },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid={`footer.${social.label.toLowerCase()}.link`}
                className="w-8 h-8 rounded-lg bg-[oklch(0.16_0.03_245)] border border-[oklch(0.24_0.02_245)] flex items-center justify-center text-muted-foreground hover:text-cyber-cyan hover:border-cyber-cyan/40 transition-all"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>

          <div className="text-xs text-muted-foreground text-center md:text-right">
            <p>&copy; {year} Isreal Olatunji. All rights reserved.</p>
            <p className="mt-1">
              Built with &hearts; using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyber-cyan hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
