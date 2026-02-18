"use client"

import { useState } from "react"
import { Check, Circle, ChevronDown, ChevronUp } from "lucide-react"
import { modules as initialModules, type Module } from "@/lib/data"

export function ModuleTracker() {
  const [moduleList, setModuleList] = useState<Module[]>(initialModules)
  const [expandedLevel, setExpandedLevel] = useState<number | null>(null)

  const toggleModule = (id: string) => {
    setModuleList((prev) =>
      prev.map((m) => (m.id === id ? { ...m, completed: !m.completed } : m))
    )
  }

  const levels = [1, 2, 3, 4, 5]

  const getLevelLabel = (level: number) => {
    const labels: Record<number, string> = {
      1: "Foundations",
      2: "Intermediate",
      3: "Advanced",
      4: "Expert",
      5: "Mastery",
    }
    return labels[level] || `Level ${level}`
  }

  return (
    <section id="modules" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold tracking-tight text-foreground">
        Module Roadmap
      </h2>

      <div className="space-y-3">
        {levels.map((level) => {
          const levelModules = moduleList.filter((m) => m.level === level)
          const completedInLevel = levelModules.filter((m) => m.completed).length
          const allCompleted = completedInLevel === levelModules.length
          const isExpanded = expandedLevel === level

          return (
            <div
              key={level}
              className="overflow-hidden rounded-xl border border-border bg-card shadow-sm"
            >
              <button
                onClick={() => setExpandedLevel(isExpanded ? null : level)}
                className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-accent/50"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                      allCompleted
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {level}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-card-foreground">
                      Level {level} &mdash; {getLevelLabel(level)}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {completedInLevel} / {levelModules.length} completed
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="hidden h-2 w-24 overflow-hidden rounded-full bg-muted sm:block">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{
                        width: `${(completedInLevel / levelModules.length) * 100}%`,
                      }}
                    />
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
              </button>

              {isExpanded && (
                <div className="border-t border-border px-5 py-3">
                  <ul className="space-y-2">
                    {levelModules.map((mod) => (
                      <li key={mod.id}>
                        <button
                          onClick={() => toggleModule(mod.id)}
                          className="flex w-full items-start gap-3 rounded-lg px-3 py-3 text-left transition-colors hover:bg-accent/40"
                        >
                          <div
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                              mod.completed
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-background text-transparent"
                            }`}
                          >
                            {mod.completed ? (
                              <Check className="h-3 w-3" />
                            ) : (
                              <Circle className="h-3 w-3" />
                            )}
                          </div>
                          <div>
                            <p
                              className={`text-sm font-medium ${
                                mod.completed
                                  ? "text-muted-foreground line-through"
                                  : "text-card-foreground"
                              }`}
                            >
                              {mod.title}
                            </p>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                              {mod.description}
                            </p>
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
