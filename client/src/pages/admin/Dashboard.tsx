import { useEffect, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { apiRequest } from "@/lib/queryClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Message, Project, Skill, Experience, User } from "@shared/schema";
import { Loader2, LogOut, CheckCircle2, Trash2, Plus, ExternalLink, Pencil, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const [skillsPage, setSkillsPage] = useState(1);
  const [skillsSearch, setSkillsSearch] = useState("");
  const [expSortOrder, setExpSortOrder] = useState<"asc" | "desc">("desc");
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [editingExperience, setEditingExperience] = useState<Experience | null>(null);
  const SKILLS_PER_PAGE = 6;

  const { data: user, isLoading: userLoading } = useQuery<User>({ queryKey: ["/api/user"] });
  const { data: messages = [], isLoading: messagesLoading } = useQuery<Message[]>({ queryKey: ["/api/admin/messages"] });
  const { data: projects = [], isLoading: projectsLoading } = useQuery<Project[]>({ queryKey: ["/api/admin/projects"] });
  const { data: skillsData = [], isLoading: skillsLoading } = useQuery<Skill[]>({ queryKey: ["/api/skills"] });
  const { data: experiences = [], isLoading: experiencesLoading } = useQuery<Experience[]>({ queryKey: ["/api/experience"] });

  const filteredSkills = skillsData.filter(s => 
    s.name.toLowerCase().includes(skillsSearch.toLowerCase()) || 
    s.category.toLowerCase().includes(skillsSearch.toLowerCase())
  );

  const sortedExperiences = [...experiences].sort((a, b) => {
    const dateA = new Date(a.startDate).getTime();
    const dateB = new Date(b.startDate).getTime();
    return expSortOrder === "desc" ? dateB - dateA : dateA - dateB;
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/logout");
    },
    onSuccess: () => {
      queryClient.setQueryData(["/api/user"], null);
      setLocation("/admin/login");
    },
  });

  const markReadMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("PATCH", `/api/admin/messages/${id}/read`);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/admin/messages"] }),
  });

  const deleteMessageMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/admin/messages/${id}`);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/admin/messages"] }),
  });

  const deleteProjectMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/admin/projects/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/projects"] });
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      toast({ title: "Project deleted" });
    },
  });

  const deleteSkillMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/admin/skills/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/skills"] });
      queryClient.invalidateQueries({ queryKey: ["/api/skills"] });
      toast({ title: "Skill deleted" });
    },
  });

  const deleteExperienceMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/admin/experience/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/experience"] });
      toast({ title: "Experience deleted" });
    },
  });

  const projectForm = useForm({
    defaultValues: {
      titleEn: "",
      titleFr: "",
      descriptionEn: "",
      descriptionFr: "",
      techStack: "",
      github: "",
      demo: "",
      image: "",
    },
  });

  const skillForm = useForm({
    defaultValues: {
      name: "",
      category: "Frontend",
    },
  });

  const experienceForm = useForm({
    defaultValues: {
      roleEn: "",
      roleFr: "",
      company: "",
      descriptionEn: "",
      descriptionFr: "",
      startDate: "",
      endDate: "",
    },
  });

  useEffect(() => {
    if (editingProject) {
      projectForm.reset({
        titleEn: editingProject.titleEn,
        titleFr: editingProject.titleFr,
        descriptionEn: editingProject.descriptionEn,
        descriptionFr: editingProject.descriptionFr,
        techStack: editingProject.techStack.join(", "),
        github: editingProject.github,
        demo: editingProject.demo || "",
        image: editingProject.image || "",
      });
    } else {
      projectForm.reset({
        titleEn: "",
        titleFr: "",
        descriptionEn: "",
        descriptionFr: "",
        techStack: "",
        github: "",
        demo: "",
        image: "",
      });
    }
  }, [editingProject]);

  useEffect(() => {
    if (editingSkill) {
      skillForm.reset({
        name: editingSkill.name,
        category: editingSkill.category as any,
      });
    } else {
      skillForm.reset({
        name: "",
        category: "Frontend",
      });
    }
  }, [editingSkill]);

  useEffect(() => {
    if (editingExperience) {
      experienceForm.reset({
        roleEn: editingExperience.roleEn,
        roleFr: editingExperience.roleFr,
        company: editingExperience.company,
        descriptionEn: editingExperience.descriptionEn,
        descriptionFr: editingExperience.descriptionFr,
        startDate: editingExperience.startDate,
        endDate: editingExperience.endDate || "",
      });
    } else {
      experienceForm.reset({
        roleEn: "",
        roleFr: "",
        company: "",
        descriptionEn: "",
        descriptionFr: "",
        startDate: "",
        endDate: "",
      });
    }
  }, [editingExperience]);

  const createProjectMutation = useMutation({
    mutationFn: async (data: any) => {
      const formatted = {
        ...data,
        techStack: data.techStack.split(",").map((s: string) => s.trim()),
      };
      if (editingProject) {
        await apiRequest("PATCH", `/api/admin/projects/${editingProject.id}`, formatted);
      } else {
        await apiRequest("POST", "/api/admin/projects", formatted);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/projects"] });
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      projectForm.reset();
      setEditingProject(null);
      toast({ title: editingProject ? "Project updated" : "Project created" });
    },
  });

  const createSkillMutation = useMutation({
    mutationFn: async (data: any) => {
      if (editingSkill) {
        await apiRequest("PATCH", `/api/admin/skills/${editingSkill.id}`, data);
      } else {
        await apiRequest("POST", "/api/admin/skills", data);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/skills"] });
      queryClient.invalidateQueries({ queryKey: ["/api/skills"] });
      skillForm.reset();
      setEditingSkill(null);
      toast({ title: editingSkill ? "Skill updated" : "Skill created" });
    },
  });

  const createExperienceMutation = useMutation({
    mutationFn: async (data: any) => {
      if (editingExperience) {
        await apiRequest("PATCH", `/api/admin/experience/${editingExperience.id}`, data);
      } else {
        await apiRequest("POST", "/api/admin/experience", data);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/experience"] });
      experienceForm.reset();
      setEditingExperience(null);
      toast({ title: editingExperience ? "Experience updated" : "Experience added" });
    },
  });

  if (userLoading) return <div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin" /></div>;
  if (!user) {
    setLocation("/admin/login");
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <a href="/" target="_blank" className="text-sm text-primary flex items-center gap-1">
            View Site <ExternalLink className="w-3 h-3" />
          </a>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-muted-foreground">Welcome, {user.username}</span>
          <Button variant="outline" size="sm" onClick={() => logoutMutation.mutate()} disabled={logoutMutation.isPending}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <main className="p-8">
        <Tabs defaultValue="messages">
          <TabsList className="mb-8">
            <TabsTrigger value="messages">Messages ({messages.length})</TabsTrigger>
            <TabsTrigger value="projects">Projects ({projects.length})</TabsTrigger>
            <TabsTrigger value="experience">Experience ({experiences.length})</TabsTrigger>
            <TabsTrigger value="skills">Skills ({skillsData.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="messages">
            <div className="grid gap-4">
              {messagesLoading ? <Loader2 className="animate-spin mx-auto" /> : 
               messages.length === 0 ? <p className="text-center text-muted-foreground">No messages yet.</p> :
               messages.slice().reverse().map((msg) => (
                <Card key={msg.id} className={msg.read ? "opacity-60" : ""}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                      {msg.name} ({msg.email})
                    </CardTitle>
                    <div className="flex gap-2">
                      {!msg.read && (
                        <Button size="icon" variant="ghost" onClick={() => markReadMutation.mutate(msg.id)}>
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                        </Button>
                      )}
                      <Button size="icon" variant="ghost" onClick={() => deleteMessageMutation.mutate(msg.id)}>
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">{msg.message}</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {new Date(msg.createdAt!).toLocaleString()}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="projects">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0">
                    <CardTitle>{editingProject ? "Edit Project" : "Add Project"}</CardTitle>
                    {editingProject && (
                      <Button variant="ghost" size="icon" onClick={() => setEditingProject(null)}>
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                  </CardHeader>
                  <CardContent>
                    <Form {...projectForm}>
                      <form onSubmit={projectForm.handleSubmit((data) => createProjectMutation.mutate(data))} className="space-y-4">
                        <FormField control={projectForm.control} name="titleEn" render={({field}) => (
                          <FormItem><FormLabel>Title (EN)</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                        )} />
                        <FormField control={projectForm.control} name="titleFr" render={({field}) => (
                          <FormItem><FormLabel>Title (FR)</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                        )} />
                        <FormField control={projectForm.control} name="techStack" render={({field}) => (
                          <FormItem><FormLabel>Tech Stack (comma separated)</FormLabel><FormControl><Input placeholder="React, Node, etc" {...field} /></FormControl></FormItem>
                        )} />
                        <FormField control={projectForm.control} name="descriptionEn" render={({field}) => (
                          <FormItem><FormLabel>Description (EN)</FormLabel><FormControl><Textarea {...field} /></FormControl></FormItem>
                        )} />
                        <FormField control={projectForm.control} name="descriptionFr" render={({field}) => (
                          <FormItem><FormLabel>Description (FR)</FormLabel><FormControl><Textarea {...field} /></FormControl></FormItem>
                        )} />
                        <FormField control={projectForm.control} name="github" render={({field}) => (
                          <FormItem><FormLabel>GitHub URL</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                        )} />
                        <FormField control={projectForm.control} name="demo" render={({field}) => (
                          <FormItem><FormLabel>Demo URL (Optional)</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                        )} />
                        <FormField control={projectForm.control} name="image" render={({field}) => (
                          <FormItem><FormLabel>Image URL (Optional)</FormLabel><FormControl><Input placeholder="https://..." {...field} /></FormControl></FormItem>
                        )} />
                        <Button type="submit" className="w-full" disabled={createProjectMutation.isPending}>
                          {editingProject ? (
                            <><Pencil className="w-4 h-4 mr-2" /> Update Project</>
                          ) : (
                            <><Plus className="w-4 h-4 mr-2" /> Create Project</>
                          )}
                        </Button>
                      </form>
                    </Form>
                  </CardContent>
                </Card>
              </div>
              <div className="lg:col-span-2 space-y-4">
                {projectsLoading ? <Loader2 className="animate-spin mx-auto" /> :
                 projects.map((p) => (
                  <Card key={p.id}>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-lg">{p.titleEn}</CardTitle>
                      <div className="flex gap-2">
                        <Button size="icon" variant="ghost" onClick={() => setEditingProject(p)}>
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button size="icon" variant="ghost" onClick={() => deleteProjectMutation.mutate(p.id)}>
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{p.descriptionEn.substring(0, 100)}...</p>
                      <div className="mt-2 flex flex-wrap gap-1">
                        {p.techStack.map(t => <span key={t} className="px-2 py-0.5 bg-secondary text-[10px] rounded">{t}</span>)}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="experience">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0">
                    <CardTitle>{editingExperience ? "Edit Experience" : "Add Experience"}</CardTitle>
                    {editingExperience && (
                      <Button variant="ghost" size="icon" onClick={() => setEditingExperience(null)}>
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                  </CardHeader>
                  <CardContent>
                    <Form {...experienceForm}>
                      <form onSubmit={experienceForm.handleSubmit((data) => createExperienceMutation.mutate(data))} className="space-y-4">
                        <FormField control={experienceForm.control} name="roleEn" render={({field}) => (
                          <FormItem><FormLabel>Role (EN)</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                        )} />
                        <FormField control={experienceForm.control} name="roleFr" render={({field}) => (
                          <FormItem><FormLabel>Role (FR)</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                        )} />
                        <FormField control={experienceForm.control} name="company" render={({field}) => (
                          <FormItem><FormLabel>Company</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                        )} />
                        <FormField control={experienceForm.control} name="startDate" render={({field}) => (
                          <FormItem><FormLabel>Start Date</FormLabel><FormControl><Input placeholder="e.g. 2023-09" {...field} /></FormControl></FormItem>
                        )} />
                        <FormField control={experienceForm.control} name="endDate" render={({field}) => (
                          <FormItem><FormLabel>End Date (Optional)</FormLabel><FormControl><Input placeholder="Present" {...field} /></FormControl></FormItem>
                        )} />
                        <FormField control={experienceForm.control} name="descriptionEn" render={({field}) => (
                          <FormItem><FormLabel>Description (EN)</FormLabel><FormControl><Textarea {...field} /></FormControl></FormItem>
                        )} />
                        <FormField control={experienceForm.control} name="descriptionFr" render={({field}) => (
                          <FormItem><FormLabel>Description (FR)</FormLabel><FormControl><Textarea {...field} /></FormControl></FormItem>
                        )} />
                        <Button type="submit" className="w-full" disabled={createExperienceMutation.isPending}>
                          {editingExperience ? (
                            <><Pencil className="w-4 h-4 mr-2" /> Update Experience</>
                          ) : (
                            <><Plus className="w-4 h-4 mr-2" /> Add Experience</>
                          )}
                        </Button>
                      </form>
                    </Form>
                  </CardContent>
                </Card>
              </div>
              <div className="lg:col-span-2 space-y-4">
                <div className="flex justify-end mb-4">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => setExpSortOrder(prev => prev === "desc" ? "asc" : "desc")}
                  >
                    Sort by Date: {expSortOrder === "desc" ? "Newest First" : "Oldest First"}
                  </Button>
                </div>
                {experiencesLoading ? <Loader2 className="animate-spin mx-auto" /> :
                 sortedExperiences.map((exp) => (
                  <Card key={exp.id}>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-lg">{exp.roleEn} at {exp.company}</CardTitle>
                      <div className="flex gap-2">
                        <Button size="icon" variant="ghost" onClick={() => setEditingExperience(exp)}>
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <Button size="icon" variant="ghost" onClick={() => deleteExperienceMutation.mutate(exp.id)}>
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-2">{exp.startDate} - {exp.endDate || "Present"}</p>
                      <p className="text-sm">{exp.descriptionEn}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="skills">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0">
                    <CardTitle>{editingSkill ? "Edit Skill" : "Add Skill"}</CardTitle>
                    {editingSkill && (
                      <Button variant="ghost" size="icon" onClick={() => setEditingSkill(null)}>
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                  </CardHeader>
                  <CardContent>
                    <Form {...skillForm}>
                      <form onSubmit={skillForm.handleSubmit((data) => createSkillMutation.mutate(data))} className="space-y-4">
                        <FormField control={skillForm.control} name="name" render={({field}) => (
                          <FormItem><FormLabel>Skill Name</FormLabel><FormControl><Input placeholder="e.g. React" {...field} /></FormControl></FormItem>
                        )} />
                        <FormField control={skillForm.control} name="category" render={({field}) => (
                          <FormItem>
                            <FormLabel>Category</FormLabel>
                            <select className="w-full p-2 border rounded bg-background" {...field}>
                              <option value="Frontend">Frontend</option>
                              <option value="Backend">Backend</option>
                              <option value="Database">Database</option>
                              <option value="Tools">Tools</option>
                              <option value="Other">Other</option>
                            </select>
                          </FormItem>
                        )} />
                        <Button type="submit" className="w-full" disabled={createSkillMutation.isPending}>
                          {editingSkill ? (
                            <><Pencil className="w-4 h-4 mr-2" /> Update Skill</>
                          ) : (
                            <><Plus className="w-4 h-4 mr-2" /> Add Skill</>
                          )}
                        </Button>
                      </form>
                    </Form>
                  </CardContent>
                </Card>
              </div>
              <div className="lg:col-span-2">
                <div className="mb-4">
                  <Input 
                    placeholder="Search skills..." 
                    value={skillsSearch}
                    onChange={(e) => {
                      setSkillsSearch(e.target.value);
                      setSkillsPage(1);
                    }}
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {filteredSkills.slice((skillsPage - 1) * SKILLS_PER_PAGE, skillsPage * SKILLS_PER_PAGE).map((s: any) => (
                    <Card key={s.id}>
                      <CardContent className="flex items-center justify-between p-4">
                        <div>
                          <p className="font-bold">{s.name}</p>
                          <p className="text-xs text-muted-foreground">{s.category}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button size="icon" variant="ghost" onClick={() => setEditingSkill(s)}>
                            <Pencil className="w-4 h-4" />
                          </Button>
                          <Button size="icon" variant="ghost" onClick={() => deleteSkillMutation.mutate(s.id)}>
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                {filteredSkills.length > SKILLS_PER_PAGE && (
                  <div className="flex justify-center gap-2 mt-6">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => setSkillsPage(p => Math.max(1, p - 1))}
                      disabled={skillsPage === 1}
                    >
                      Previous
                    </Button>
                    <span className="flex items-center px-4 text-sm font-medium">
                      Page {skillsPage} of {Math.ceil(filteredSkills.length / SKILLS_PER_PAGE)}
                    </span>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => setSkillsPage(p => p + 1)}
                      disabled={skillsPage >= Math.ceil(filteredSkills.length / SKILLS_PER_PAGE)}
                    >
                      Next
                    </Button>
                  </div>
                )}
                {filteredSkills.length === 0 && (
                  <p className="text-center text-muted-foreground py-8">No skills found matching your search.</p>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
