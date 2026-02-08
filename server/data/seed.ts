import { scrypt, randomBytes } from "node:crypto";
import { promisify } from "node:util";
import { db } from "../db";
import { users, projects, skills, experience } from "../../shared/schema";
import { eq } from "drizzle-orm";

const hash = promisify(scrypt);

async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const derivedKey = (await hash(password, salt, 64)) as Buffer;
  return `${derivedKey.toString("hex")}.${salt}`;
}

export async function seed() {
  console.log("Starting database seeding...");

  // Seed Admin User
  const existingAdmin = await db.select().from(users).where(eq(users.username, "admin"));
  if (existingAdmin.length === 0) {
    const password = await hashPassword("ilan2001");
    await db.insert(users).values({
      username: "admin",
      password,
    });
    console.log("Admin user created.");
  } else {
    console.log("Admin user already exists.");
  }

  // Seed Projects
  const currentProjects = await db.select().from(projects);
  if (currentProjects.length === 0) {
    const defaultProjects = [
      {
        titleEn: "Real Estate Platform",
        titleFr: "Plateforme Immobilière",
        descriptionEn: "A comprehensive real estate platform with multi-criteria search, detailed property pages, and administrative dashboard.",
        descriptionFr: "Une plateforme immobilière complète avec recherche multicritères, pages de propriétés détaillées et tableau de bord administratif.",
        techStack: ["NestJS", "Node.js", "React.js", "PostgreSQL"],
        github: "https://github.com/ilias-anouar",
        demo: "https://demo.com",
        order: 1,
      },
      {
        titleEn: "E-Learning Management System",
        titleFr: "Système de Gestion de l'Apprentissage",
        descriptionEn: "Academic management platform for managing students, courses, and schedules.",
        descriptionFr: "Plateforme de gestion académique pour la gestion des étudiants, des cours et des horaires.",
        techStack: ["PHP", "JavaScript", "Bootstrap"],
        github: "https://github.com/ilias-anouar",
        demo: "https://demo.com",
        order: 2,
      },
      {
        titleEn: "Professional Portfolio",
        titleFr: "Portfolio Professionnel",
        descriptionEn: "Modern bilingual portfolio showcasing skills and projects with a custom CMS.",
        descriptionFr: "Portfolio bilingue moderne présentant les compétences et les projets avec un CMS personnalisé.",
        techStack: ["React", "Express", "TypeScript", "Tailwind CSS"],
        github: "https://github.com/ilias-anouar",
        demo: "https://demo.com",
        order: 3,
      },
      {
        titleEn: "Public Media Management Application",
        titleFr: "Application de gestion d'une médiathèque publique",
        descriptionEn: "Library management system built with PHP and Bootstrap.",
        descriptionFr: "Système de gestion de bibliothèque construit avec PHP et Bootstrap.",
        techStack: ["PHP", "HTML", "CSS", "JavaScript", "Bootstrap"],
        github: "https://github.com/ilias-anouar",
        order: 4,
      },
      {
        titleEn: "Real Estate Ads Application",
        titleFr: "Application de gestion des annonces immobilières",
        descriptionEn: "Real estate listing platform with search and management features.",
        descriptionFr: "Plateforme d'annonces immobilières avec fonctionnalités de recherche et de gestion.",
        techStack: ["PHP", "HTML", "CSS", "JavaScript", "Bootstrap"],
        github: "https://github.com/ilias-anouar",
        order: 5,
      },
    ];
    await db.insert(projects).values(defaultProjects);
    console.log("Projects seeded.");
  }

  // Seed Skills
  const currentSkills = await db.select().from(skills);
  if (currentSkills.length === 0) {
    const defaultSkills = [
      { name: "React.js", category: "Frontend", order: 1 },
      { name: "TypeScript", category: "Frontend", order: 2 },
      { name: "Next.js", category: "Frontend", order: 3 },
      { name: "Tailwind CSS", category: "Frontend", order: 4 },
      { name: "Bootstrap", category: "Frontend", order: 5 },
      { name: "NestJS", category: "Backend", order: 6 },
      { name: "Node.js", category: "Backend", order: 7 },
      { name: "Express.js", category: "Backend", order: 8 },
      { name: "PostgreSQL", category: "Database", order: 9 },
      { name: "MySQL", category: "Database", order: 10 },
      { name: "Git", category: "Tools", order: 11 },
      { name: "Puppeteer", category: "Tools", order: 12 },
      { name: "Docker", category: "Tools", order: 13 },
    ];
    await db.insert(skills).values(defaultSkills);
    console.log("Skills seeded.");
  }

  // Seed Experience
  const currentExp = await db.select().from(experience);
  if (currentExp.length === 0) {
    const defaultExp = [
      {
        roleEn: "Full Stack Developer",
        roleFr: "Développeur Full Stack",
        company: "Ein Consulting, Tanger",
        descriptionEn: "Development and maintenance of a web application with NestJS, Node.js, React.js and PostgreSQL. Creation of automation scripts with Puppeteer. Technical support and monitoring.",
        descriptionFr: "Développement et maintenance d’une application web avec NestJS, Node.js, React.js et PostgreSQL. Création de scripts d’automatisation avec Puppeteer. Support technique et supervision.",
        startDate: "2023-09",
        order: 1,
      },
    ];
    await db.insert(experience).values(defaultExp);
    console.log("Experience seeded.");
  }

  console.log("Database seeding completed.");
}
