import {
  Hammer,
  Lightbulb,
  AlertTriangle,
  ArrowRight,
  CalendarDays,
} from "lucide-react"
import { weeklyLogs } from "@/lib/data"

const logCategories = [
  { key: "built" as const, label: "Built", icon: Hammer, color: "text-primary" },
  { key: "learned" as const, label: "Learned", icon: Lightbulb, color: "text-primary" },
  { key: "failed" as const, label: "Failed", icon: AlertTriangle, color: "text-primary" },
  { key: "next" as const, label: "Next", icon: ArrowRight, color: "text-primary" },
]

export function WeeklyLog() {
  return (
    <section id="weekly-log" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold tracking-tight text-foreground">
        Weekly Log
      </h2>

      <div className="space-y-4">
        {weeklyLogs.map((log) => (
          <div
            key={log.id}
            className="rounded-xl border border-border bg-card p-5 shadow-sm"
          >
            <div className="mb-4 flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-primary" />
              <h3 className="text-sm font-semibold text-card-foreground">
                {log.week}
              </h3>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {logCategories.map((cat) => (
                <div
                  key={cat.key}
                  className="rounded-lg bg-background/60 px-4 py-3"
                >
                  <div className="mb-1.5 flex items-center gap-2">
                    <cat.icon className={`h-3.5 w-3.5 ${cat.color}`} />
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {cat.label}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-card-foreground">
                    {log[cat.key]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
