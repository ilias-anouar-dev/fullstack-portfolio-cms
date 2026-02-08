import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Section } from "@/components/Section";
import { useLanguage } from "@/hooks/use-language";
import { useSubmitContact } from "@/hooks/use-contact";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { insertMessageSchema, type InsertMessage, type Project, type Skill, type Experience } from "@shared/schema";
import { 
  Github, 
  Linkedin, 
  Mail, 
  Download, 
  ArrowRight, 
  Server, 
  Database, 
  Globe, 
  Layout, 
  Terminal, 
  Cpu, 
  Building2, 
  BookOpen, 
  Briefcase,
  ChevronUp,
  Code2
} from "lucide-react";
import { Link as ScrollLink, animateScroll as scroll } from "react-scroll";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery } from "@tanstack/react-query";

export default function Home() {
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const submitContact = useSubmitContact();
  const [showScrollTop, setShowScrollTop] = useState(false);

  const { data: projects = [] } = useQuery<Project[]>({ queryKey: ["/api/projects"] });
  const { data: skillsData = [] } = useQuery<Skill[]>({ queryKey: ["/api/skills"] });
  const { data: experiences = [] } = useQuery<Experience[]>({ queryKey: ["/api/experience"] });

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const cvPath = language === "en" ? "/cv/Ilias_Anouar_CV_EN.pdf" : "/cv/Ilias_Anouar_CV_FR.pdf";

  const form = useForm<InsertMessage>({
    resolver: zodResolver(insertMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: InsertMessage) => {
    submitContact.mutate(data, {
      onSuccess: () => {
        toast({
          title: t("contact.success"),
          className: "bg-green-500 text-white border-none",
        });
        form.reset();
      },
      onError: (error) => {
        toast({
          title: t("contact.error"),
          description: error.message,
          variant: "destructive",
        });
      },
    });
  };

  const skillIcons: Record<string, any> = {
    "Frontend": <Layout className="w-6 h-6 text-blue-500" />,
    "Backend": <Server className="w-6 h-6 text-green-500" />,
    "Database": <Database className="w-6 h-6 text-orange-500" />,
    "Tools": <Terminal className="w-6 h-6 text-purple-500" />,
    "Other": <Terminal className="w-6 h-6 text-slate-500" />,
  };

  const groupedSkills = skillsData.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill.name);
    return acc;
  }, {} as Record<string, string[]>);

  const skills = Object.entries(groupedSkills).map(([category, items]) => ({
    category,
    icon: skillIcons[category] || <Terminal className="w-6 h-6 text-slate-500" />,
    items,
  }));

  const reasons = [
    t("hire.p1"),
    t("hire.p2"),
    t("hire.p3"),
    t("hire.p4"),
    t("hire.p5"),
  ];

  return (
    <div className="bg-background min-h-screen">
      <Navbar />

      {/* Hero Section */}
    <section id="home" className="min-h-screen flex items-center pt-20 relative overflow-hidden">
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        
        <div className="container-padding grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold mb-6 tracking-widest uppercase">
              {t("hero.role") || "Full Stack Developer"}
            </div>
            <h1 className="text-6xl lg:text-8xl font-bold mb-6 leading-tight tracking-tight">
              {t("hero.name")}
            </h1>
            <p className="text-xl lg:text-2xl text-muted-foreground mb-4 font-light tracking-wide">
              {t("hero.title")}
            </p>
            <p className="text-lg text-foreground/80 mb-8 max-w-lg leading-relaxed">
              {t("hero.tagline")}
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a
                href={cvPath}
                download
                className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-bold flex items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-1"
              >
                <Download className="w-5 h-5" />
                {t("hero.cta.cv") || (language === 'en' ? "Download CV" : "Télécharger CV")}
              </a>
              <ScrollLink
                to="projects"
                smooth={true}
                className="px-8 py-3 border border-border bg-background text-foreground rounded-full font-bold hover:bg-muted transition-all cursor-pointer hover:border-foreground"
              >
                {t("hero.cta.projects")}
              </ScrollLink>
            </div>

            <div className="mt-12 flex items-center gap-2 text-sm text-muted-foreground">
              <Globe className="w-4 h-4" />
              {t("hero.location")}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 w-full max-w-md mx-auto aspect-square rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary/20 to-secondary border border-white/10 flex items-center justify-center">
              {/* Placeholder for Profile Image or Graphic */}
              <Code2 className="w-32 h-32 text-foreground/20" />
            </div>
            {/* Decor elements */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary rounded-2xl -z-10 opacity-20" />
            <div className="absolute -top-6 -left-6 w-24 h-24 border-2 border-primary rounded-2xl -z-10 opacity-20" />
          </motion.div>
        </div>
      </section>

      {/* About Section */}
    <Section id="about" className="bg-secondary/30">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center relative inline-block left-1/2 -translate-x-1/2">
          {t("about.title")}
          <span className="absolute -bottom-4 left-0 w-full h-1 bg-primary rounded-full opacity-30" />
        </h2>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg md:text-xl leading-relaxed text-muted-foreground font-light">
            {t("about.content")}
          </p>
        </div>
      </Section>

      {/* Skills Section */}
      <Section id="skills">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">{t("skills.title")}</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl bg-card border border-border shadow-sm hover:shadow-lg transition-all"
            >
              <div className="mb-4 p-3 bg-secondary rounded-xl inline-block">
                {skill.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 font-sans">{skill.category}</h3>
              <ul className="space-y-2">
                {skill.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-muted-foreground text-sm">
                    <div className="w-1.5 h-1.5 bg-primary/50 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Experience Section */}
      <Section id="experience" className="bg-primary text-primary-foreground">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center text-white">{t("exp.title")}</h2>
        <div className="max-w-4xl mx-auto">
          {experiences.map((job, idx) => (
            <div key={idx} className="relative pl-8 md:pl-0">
              {/* Timeline Line (Desktop) */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-primary-foreground/20 -translate-x-1/2" />
              
              <div className="md:flex items-center justify-between mb-12 relative">
                {/* Timeline Dot (Desktop) */}
                <div className="hidden md:block absolute left-1/2 top-0 w-4 h-4 bg-white rounded-full border-4 border-primary -translate-x-1/2" />

                <div className="md:w-[45%] md:text-right pr-8">
                  <h3 className="text-2xl font-bold mb-1">{language === "en" ? job.roleEn : job.roleFr}</h3>
                  <div className="text-primary-foreground/80 font-medium mb-4">{job.company}</div>
                  <div className="inline-block px-3 py-1 bg-white/10 rounded-full text-xs font-mono mb-4 md:hidden">
                    {job.startDate} - {job.endDate || t("exp.current")}
                  </div>
                </div>

                <div className="md:w-[45%] pl-8">
                  <div className="hidden md:inline-block px-3 py-1 bg-white/10 rounded-full text-xs font-mono mb-4">
                    {job.startDate} - {job.endDate || t("exp.current")}
                  </div>
                  <p className="text-primary-foreground/80 leading-relaxed text-sm">
                    {language === "en" ? job.descriptionEn : job.descriptionFr}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Projects Section */}
      <Section id="projects">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">{t("proj.title")}</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              className="group rounded-2xl bg-card border border-border overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full"
            >
              <div className="h-48 bg-secondary flex items-center justify-center border-b border-border relative overflow-hidden group-hover:bg-secondary/80 transition-colors">
                {/* Decorative Pattern */}
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
                <div className="relative z-10 transform group-hover:scale-110 transition-transform duration-500">
                  {project.image ? (
                    <img src={project.image} alt={language === "en" ? project.titleEn : project.titleFr} className="object-cover w-full h-full" />
                  ) : (
                    <Building2 className="w-8 h-8 text-primary" />
                  )}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {language === "en" ? project.titleEn : project.titleFr}
                </h3>
                <p className="text-muted-foreground mb-6 text-sm leading-relaxed flex-grow">
                  {language === "en" ? project.descriptionEn : project.descriptionFr}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.techStack.map((tag, i) => (
                    <span key={i} className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex gap-4">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-sm font-bold flex items-center gap-1 hover:text-primary">
                    <Github className="w-4 h-4" /> Code
                  </a>
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-sm font-bold flex items-center gap-1 hover:text-primary">
                      <Globe className="w-4 h-4" /> Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Why Hire Me */}
      <Section id="why-hire-me" className="bg-secondary/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12">{t("hire.title")}</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {reasons.map((reason, idx) => (
              <div
                key={idx}
                className="px-6 py-3 bg-background border border-border rounded-full shadow-sm text-foreground font-medium flex items-center gap-2"
              >
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                {reason}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Contact Section */}
      <Section id="contact">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold mb-6">{t("contact.title")}</h2>
            <p className="text-muted-foreground mb-12 text-lg">
              {language === "en" 
                ? "Interested in working together? Let's connect." 
                : "Intéressé par une collaboration ? Contactez-moi."}
            </p>
            
            <div className="space-y-6">
              <a href="mailto:ilyasanouar01@gmail.com" className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary transition-colors group">
                <div className="p-3 bg-secondary rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground font-medium">{t("contact.email")}</div>
                  <div className="text-lg font-semibold">ilyasanouar01@gmail.com</div>
                </div>
              </a>

              <a href="https://github.com/ilias-anouar-dev" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary transition-colors group">
                <div className="p-3 bg-secondary rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Github className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground font-medium">GitHub</div>
                  <div className="text-lg font-semibold">github.com/ilias-anouar-dev</div>
                </div>
              </a>

              <a href="https://www.linkedin.com/in/ilias-anouar01/" className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary transition-colors group">
                <div className="p-3 bg-secondary rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Linkedin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground font-medium">LinkedIn</div>
                  <div className="text-lg font-semibold">ilias-anouar01</div>
                </div>
              </a>
            </div>
          </div>

          <div className="bg-card border border-border rounded-3xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold mb-6 font-sans">{language === 'en' ? "Send a Message" : "Envoyer un message"}</h3>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium ml-1">{t("contact.name")}</label>
                <input
                  {...form.register("name")}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  placeholder={language === 'en' ? "John Doe" : "Jean Dupont"}
                />
                {form.formState.errors.name && (
                  <p className="text-red-500 text-sm ml-1">{form.formState.errors.name.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium ml-1">{t("contact.email")}</label>
                <input
                  {...form.register("email")}
                  type="email"
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  placeholder="john@example.com"
                />
                {form.formState.errors.email && (
                  <p className="text-red-500 text-sm ml-1">{form.formState.errors.email.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium ml-1">{t("contact.message")}</label>
                <textarea
                  {...form.register("message")}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                  placeholder={language === 'en' ? "Hello, I'd like to talk about..." : "Bonjour, je voudrais discuter de..."}
                />
                {form.formState.errors.message && (
                  <p className="text-red-500 text-sm ml-1">{form.formState.errors.message.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitContact.isPending}
                className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-bold text-lg shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 active:shadow-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {submitContact.isPending ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    {t("contact.sending")}
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    {t("contact.send")}
                    <ArrowRight className="w-5 h-5" />
                  </span>
                )}
              </button>
            </form>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="py-8 border-t border-border mt-20 text-center text-muted-foreground text-sm">
        <div className="container-padding">
          <p>© {new Date().getFullYear()} Ilias Anouar. {language === "en" ? "All rights reserved." : "Tous droits réservés."}</p>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={() => scroll.scrollToTop()}
            className="fixed bottom-8 right-8 p-3 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all z-50 group"
            aria-label="Scroll to top"
          >
            <ChevronUp className="w-6 h-6 transition-transform group-hover:-translate-y-0.5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
