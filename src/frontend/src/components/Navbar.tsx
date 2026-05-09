import { Menu, Shield, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.getElementById(href.replace("#", ""));
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[oklch(0.09_0.025_245/0.95)] backdrop-blur-lg border-b border-[oklch(0.24_0.02_245)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between">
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

        <nav
          className="hidden md:flex items-center gap-1"
          data-ocid="nav.panel"
        >
          {navLinks.map((link) => (
            <button
              key={link.href}
              type="button"
              data-ocid={`nav.${link.label.toLowerCase()}.link`}
              onClick={() => handleNav(link.href)}
              className={`px-3 py-1.5 text-xs font-medium tracking-[0.12em] uppercase transition-all duration-200 relative ${
                activeSection === link.href.replace("#", "")
                  ? "text-cyber-cyan"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
              {activeSection === link.href.replace("#", "") && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[2px] bg-cyber-cyan rounded-full" />
              )}
            </button>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            data-ocid="nav.consult.button"
            onClick={() => handleNav("#contact")}
            className="btn-gradient px-4 py-2 rounded-full text-xs font-semibold tracking-[0.1em] uppercase"
          >
            Request Consult
          </button>
        </div>

        <button
          type="button"
          className="md:hidden text-muted-foreground hover:text-foreground"
          onClick={() => setMenuOpen(!menuOpen)}
          data-ocid="nav.mobile.toggle"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[oklch(0.12_0.03_245/0.98)] border-t border-[oklch(0.24_0.02_245)] px-6 py-4 flex flex-col gap-2">
          {navLinks.map((link) => (
            <button
              key={link.href}
              type="button"
              data-ocid={`nav.mobile.${link.label.toLowerCase()}.link`}
              onClick={() => handleNav(link.href)}
              className={`text-left px-3 py-2 text-sm tracking-wider uppercase transition-colors ${
                activeSection === link.href.replace("#", "")
                  ? "text-cyber-cyan"
                  : "text-muted-foreground"
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNav("#contact")}
            className="btn-gradient mt-2 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase"
          >
            Request Consult
          </button>
        </div>
      )}
    </header>
  );
}
