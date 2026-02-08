import { useState, useEffect, createContext, useContext } from "react";

type Language = "en" | "fr";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

// Simple translation dictionary
const translations: Record<Language, Record<string, string>> = {
  en: {
    // Nav
    "nav.home": "Home",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.contact": "Contact",

    // Hero
    "hero.role": "Full Stack Developer",
    "hero.name": "ILIAS ANOUAR",
    "hero.title": "Full Stack Developer | Node.js | TypeScript | PostgreSQL",
    "hero.tagline": "Full Stack Developer building scalable, production-ready web applications.",
    "hero.cta.projects": "View Projects",
    "hero.cta.cv": "Download CV",
    "hero.cta.contact": "Contact Me",
    "hero.location": "Tangier, Morocco (Open to relocation & remote)",

    // About
    "about.title": "About Me",
    "about.content": "Full Stack Developer focused on scalable backend architectures, API design, and automation. Experienced in building high-performance Node.js systems and streamlining deployments through CI/CD.",

    // Skills
    "skills.title": "Technical Expertise",
    "skills.frontend": "Frontend",
    "skills.backend": "Backend",
    "skills.database": "Database",
    "skills.other": "DevOps & Tools",

    // Experience
    "exp.title": "Experience",
    "exp.role": "Full Stack Developer",
    "exp.period": "Sept 2023 – Present",
    "exp.current": "Present",
    "exp.desc1": "Engineered production-grade web applications using NestJS, React, and PostgreSQL.",
    "exp.desc2": "Developed high-efficiency automation workflows with Puppeteer, reducing manual overhead.",
    "exp.desc3": "Optimized system performance and monitored deployments for high availability.",
    "exp.desc4": "Collaborated in cross-functional teams to deliver scalable technical solutions.",

    // Projects
    "proj.title": "Projects",
    "proj.p1.title": "Enterprise Production System",
    "proj.p1.desc": "Scalable enterprise platform featuring secure authentication, RBAC, and automated reporting dashboards.",
    "proj.p2.title": "Library Management",
    "proj.p2.desc": "High-performance CRUD system for user and resource management.",
    "proj.p3.title": "Real Estate Platform",
    "proj.p3.desc": "Property listing engine with advanced administrative dashboard.",

    // Why Hire Me
    "hire.title": "Core Competencies",
    "hire.p1": "Production Experience",
    "hire.p2": "Backend Specialist",
    "hire.p3": "Automation Focus",
    "hire.p4": "Clean Architecture",
    "hire.p5": "Fast Learner",

    // Contact
    "contact.title": "Get In Touch",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.message": "Message",
    "contact.send": "Send Message",
    "contact.sending": "Sending...",
    "contact.success": "Message sent successfully!",
    "contact.error": "Failed to send message.",
    "contact.info": "Contact Information",
  },
  fr: {
    // Nav
    "nav.home": "Accueil",
    "nav.about": "À Propos",
    "nav.skills": "Compétences",
    "nav.experience": "Expérience",
    "nav.projects": "Projets",
    "nav.contact": "Contact",

    // Hero
    "hero.role": "Développeur Full Stack",
    "hero.name": "ILIAS ANOUAR",
    "hero.title": "Développeur Full Stack | Node.js | TypeScript | PostgreSQL",
    "hero.tagline": "Développeur Full Stack, expert en applications web évolutives et performantes.",
    "hero.cta.projects": "Voir mes projets",
    "hero.cta.cv": "Télécharger CV",
    "hero.cta.contact": "Me contacter",
    "hero.location": "Tanger, Maroc (Ouvert à la relocalisation & télétravail)",

    // About
    "about.title": "À propos de moi",
    "about.content": "Développeur Full Stack spécialisé en architectures backend, conception d'API et automatisation. Expert en systèmes Node.js haute performance et optimisation de déploiements CI/CD.",

    // Skills
    "skills.title": "Compétences Techniques",
    "skills.frontend": "Frontend",
    "skills.backend": "Backend",
    "skills.database": "Base de Données",
    "skills.other": "Outils & DevOps",

    // Experience
    "exp.title": "Expérience",
    "exp.role": "Développeur Full Stack",
    "exp.period": "Sept 2023 – Présent",
    "exp.current": "Présent",
    "exp.desc1": "Conception d'applications web de production avec NestJS, React et PostgreSQL.",
    "exp.desc2": "Développement de workflows d'automatisation avec Puppeteer, optimisant l'efficacité opérationnelle.",
    "exp.desc3": "Optimisation des performances système et monitoring des déploiements.",
    "exp.desc4": "Collaboration transverse pour livrer des solutions techniques évolutives.",

    // Projects
    "proj.title": "Projets",
    "proj.p1.title": "Système de Production d'Entreprise",
    "proj.p1.desc": "Plateforme d'entreprise évolutive avec authentification sécurisée, RBAC et tableaux de bord automatisés.",
    "proj.p2.title": "Gestion de Bibliothèque",
    "proj.p2.desc": "Système CRUD haute performance pour la gestion des utilisateurs et des ressources.",
    "proj.p3.title": "Plateforme Immobilière",
    "proj.p3.desc": "Moteur d'annonces immobilières avec tableau de bord administratif avancé.",

    // Why Hire Me
    "hire.title": "Compétences Clés",
    "hire.p1": "Expérience en Production",
    "hire.p2": "Expert Backend",
    "hire.p3": "Culture Automatisation",
    "hire.p4": "Architecture Propre",
    "hire.p5": "Apprentissage Rapide",

    // Contact
    "contact.title": "Me Contacter",
    "contact.name": "Nom",
    "contact.email": "Email",
    "contact.message": "Message",
    "contact.send": "Envoyer",
    "contact.sending": "Envoi...",
    "contact.success": "Message envoyé avec succès !",
    "contact.error": "Échec de l'envoi du message.",
    "contact.info": "Informations de Contact",
  },
};

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("language") as Language) || "en";
    }
    return "en";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "fr" : "en"));
  };

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
