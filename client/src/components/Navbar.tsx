import { useState, useEffect } from "react";
import { Link as ScrollLink } from "react-scroll";
import { Menu, X, Code2, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/hooks/use-language";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSwitch } from "./LanguageSwitch";

export function Navbar() {
  const { t, language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const cvPath = language === "en" ? "/cv/Ilias_Anouar_CV_EN.pdf" : "/cv/Ilias_Anouar_CV_FR.pdf";

  const navLinks = [
    { name: t("nav.home"), to: "home" },
    { name: t("nav.about"), to: "about" },
    { name: t("nav.skills"), to: "skills" },
    { name: t("nav.experience"), to: "experience" },
    { name: t("nav.projects"), to: "projects" },
    { name: t("nav.contact"), to: "contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container-padding flex items-center justify-between">
        {/* Logo */}
        <ScrollLink
          to="home"
          smooth={true}
          className="flex items-center gap-2 cursor-pointer text-primary font-sans font-bold text-2xl"
        >
          <Code2 className="w-8 h-8 text-primary" />
          <span>IA.</span>
        </ScrollLink>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <ScrollLink
              key={link.to}
              to={link.to}
              spy={true}
              smooth={true}
              offset={-100}
              className="text-muted-foreground hover:text-primary cursor-pointer transition-colors font-medium text-sm tracking-wide"
              activeClass="text-primary font-semibold"
            >
              {link.name}
            </ScrollLink>
          ))}
          
          <div className="flex items-center gap-6 pl-6 border-l border-border/50">
            <a
              href={cvPath}
              download
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-full text-xs font-bold hover:opacity-90 transition-opacity"
            >
              <Download className="w-3.5 h-3.5" />
              {t("hero.cta.cv")}
            </a>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <LanguageSwitch />
            </div>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background border-b border-border overflow-hidden"
          >
            <div className="container-padding py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <ScrollLink
                  key={link.to}
                  to={link.to}
                  smooth={true}
                  offset={-80}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-foreground py-2 border-b border-border/10"
                >
                  {link.name}
                </ScrollLink>
              ))}
              
              <a
                href={cvPath}
                download
                className="flex items-center justify-center gap-2 w-full py-4 bg-primary text-primary-foreground rounded-xl font-bold mt-2"
              >
                <Download className="w-5 h-5" />
                {t("hero.cta.cv")}
              </a>

              <div className="flex items-center justify-between mt-4 p-4 bg-muted/50 rounded-xl">
                <span className="text-muted-foreground text-sm">Preferences</span>
                <div className="flex gap-4">
                  <ThemeToggle />
                  <LanguageSwitch />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
