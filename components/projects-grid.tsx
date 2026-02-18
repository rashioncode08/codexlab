"use client"

import { useState } from "react"
import { ExternalLink, Github, Plus, X, Cpu } from "lucide-react"
import { projects as initialProjects, type Project } from "@/lib/data"

export function ProjectsGrid() {
  const [projectList, setProjectList] = useState<Project[]>(initialProjects)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    title: "",
    description: "",
    tools: "",
    model: "",
    githubLink: "",
    demoLink: "",
  })

  const handleAdd = () => {
    if (!form.title.trim()) return
    const newProject: Project = {
      id: `p${Date.now()}`,
      title: form.title,
      description: form.description,
      tools: form.tools.split(",").map((t) => t.trim()).filter(Boolean),
      model: form.model,
      githubLink: form.githubLink,
      demoLink: form.demoLink,
    }
    setProjectList((prev) => [newProject, ...prev])
    setForm({ title: "", description: "", tools: "", model: "", githubLink: "", demoLink: "" })
    setShowForm(false)
  }

  return (
    <section id="projects" className="scroll-mt-20">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight text-foreground">
          Projects
        </h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-[#560B18]"
        >
          {showForm ? (
            <>
              <X className="h-4 w-4" />
              Cancel
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" />
              Add Project
            </>
          )}
        </button>
      </div>

      {/* Add project form */}
      {showForm && (
        <div className="mb-6 rounded-xl border border-border bg-card p-5 shadow-sm">
          <h3 className="mb-4 text-sm font-semibold text-card-foreground">
            New Project
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Title *
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Project name"
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Model
              </label>
              <input
                type="text"
                value={form.model}
                onChange={(e) => setForm({ ...form, model: e.target.value })}
                placeholder="e.g. GPT-4o"
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Description
              </label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Brief project description"
                rows={2}
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Tools (comma-separated)
              </label>
              <input
                type="text"
                value={form.tools}
                onChange={(e) => setForm({ ...form, tools: e.target.value })}
                placeholder="Next.js, Tailwind, AI SDK"
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                GitHub Link
              </label>
              <input
                type="url"
                value={form.githubLink}
                onChange={(e) => setForm({ ...form, githubLink: e.target.value })}
                placeholder="https://github.com/..."
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Demo Link
              </label>
              <input
                type="url"
                value={form.demoLink}
                onChange={(e) => setForm({ ...form, demoLink: e.target.value })}
                placeholder="https://your-demo.vercel.app"
                className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={handleAdd}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-[#560B18]"
              >
                Save Project
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Project cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        {projectList.map((project) => (
          <div
            key={project.id}
            className="group flex flex-col justify-between rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:shadow-md"
          >
            <div>
              <div className="mb-3 flex items-start justify-between">
                <h3 className="text-base font-semibold text-card-foreground">
                  {project.title}
                </h3>
                <div className="flex items-center gap-1.5 rounded-md bg-primary/10 px-2.5 py-1">
                  <Cpu className="h-3 w-3 text-primary" />
                  <span className="text-xs font-medium text-primary">
                    {project.model}
                  </span>
                </div>
              </div>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <div className="mb-4 flex flex-wrap gap-1.5">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3 border-t border-border pt-4">
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <Github className="h-3.5 w-3.5" />
                Source
              </a>
              <a
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
