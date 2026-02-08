import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { setupAuth } from "./auth";
import { insertProjectSchema, insertExperienceSchema, insertSkillSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  setupAuth(app);

  // Protected Admin Middleware
  const isAdmin = (req: any, res: any, next: any) => {
    if (req.isAuthenticated()) return next();
    res.status(401).send("Unauthorized");
  };

  // Public Data Routes
  app.get("/api/projects", async (_req, res) => {
    const projects = await storage.getProjects();
    res.json(projects.filter(p => p.visible));
  });

  app.get("/api/experience", async (_req, res) => {
    const experience = await storage.getExperience();
    res.json(experience.filter(e => e.visible));
  });

  app.get("/api/skills", async (_req, res) => {
    const skills = await storage.getSkills();
    res.json(skills);
  });

  // Public Contact Submission
  app.post("/api/contact", async (req, res) => {
    const message = await storage.createMessage(req.body);
    res.status(201).json(message);
  });

  // Admin CRUD Routes
  app.get("/api/admin/messages", isAdmin, async (_req, res) => {
    const messages = await storage.getMessages();
    res.json(messages);
  });

  app.patch("/api/admin/messages/:id/read", isAdmin, async (req, res) => {
    const message = await storage.markMessageRead(parseInt(req.params.id));
    res.json(message);
  });

  app.delete("/api/admin/messages/:id", isAdmin, async (req, res) => {
    await storage.deleteMessage(parseInt(req.params.id));
    res.sendStatus(200);
  });

  // Admin Project CRUD
  app.get("/api/admin/projects", isAdmin, async (_req, res) => {
    const projects = await storage.getProjects();
    res.json(projects);
  });

  app.post("/api/admin/projects", isAdmin, async (req, res) => {
    const data = insertProjectSchema.parse(req.body);
    const project = await storage.createProject(data);
    res.status(201).json(project);
  });

  app.patch("/api/admin/projects/:id", isAdmin, async (req, res) => {
    const project = await storage.updateProject(parseInt(req.params.id), req.body);
    res.json(project);
  });

  app.delete("/api/admin/projects/:id", isAdmin, async (req, res) => {
    await storage.deleteProject(parseInt(req.params.id));
    res.sendStatus(200);
  });

  // Admin Skills CRUD
  app.post("/api/admin/skills", isAdmin, async (req, res) => {
    const data = insertSkillSchema.parse(req.body);
    const skill = await storage.createSkill(data);
    res.status(201).json(skill);
  });

  app.patch("/api/admin/skills/:id", isAdmin, async (req, res) => {
    const skill = await storage.updateSkill(parseInt(req.params.id), req.body);
    res.json(skill);
  });

  app.delete("/api/admin/skills/:id", isAdmin, async (req, res) => {
    await storage.deleteSkill(parseInt(req.params.id));
    res.sendStatus(200);
  });

  // Admin Experience CRUD
  app.post("/api/admin/experience", isAdmin, async (req, res) => {
    const data = insertExperienceSchema.parse(req.body);
    const exp = await storage.createExperience(data);
    res.status(201).json(exp);
  });

  app.patch("/api/admin/experience/:id", isAdmin, async (req, res) => {
    const exp = await storage.updateExperience(parseInt(req.params.id), req.body);
    res.json(exp);
  });

  app.delete("/api/admin/experience/:id", isAdmin, async (req, res) => {
    await storage.deleteExperience(parseInt(req.params.id));
    res.sendStatus(200);
  });

  // INITIAL ADMIN CREATION (ONE-TIME USE)
  // To create your admin account, visit /api/admin/setup-first-account
  app.get("/api/admin/setup-first-account", async (_req, res) => {
    const existing = await storage.getUserByUsername("admin");
    if (existing) return res.send("Admin already exists");
    
    const bcrypt = await import("bcryptjs");
    const hashedPassword = await bcrypt.default.hash("admin123", 10);
    const user = await storage.createUser({
      username: "admin",
      password: hashedPassword
    });
    res.send("Admin created with username 'admin' and password 'admin123'. PLEASE CHANGE THIS IMMEDIATELY.");
  });

  return httpServer;
}
