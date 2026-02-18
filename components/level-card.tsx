import { Trophy, TrendingUp, BookOpen, Zap } from "lucide-react"
import { modules, currentLevel, maxLevel } from "@/lib/data"

export function LevelCard() {
  const completedCount = modules.filter((m) => m.completed).length
  const totalCount = modules.length
  const progressPercent = Math.round((completedCount / totalCount) * 100)

  const stats = [
    {
      label: "Current Level",
      value: `${currentLevel} / ${maxLevel}`,
      icon: Trophy,
    },
    {
      label: "Modules Done",
      value: `${completedCount} / ${totalCount}`,
      icon: BookOpen,
    },
    {
      label: "Completion",
      value: `${progressPercent}%`,
      icon: TrendingUp,
    },
    {
      label: "Current Streak",
      value: "12 weeks",
      icon: Zap,
    },
  ]

  return (
    <section id="dashboard" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold tracking-tight text-foreground">
        Dashboard Overview
      </h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="group rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:shadow-md"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </span>
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                <stat.icon className="h-4.5 w-4.5 text-primary" />
              </div>
            </div>
            <p className="text-2xl font-bold tracking-tight text-card-foreground">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Overall progress bar */}
      <div className="mt-6 rounded-xl border border-border bg-card p-5 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-medium text-muted-foreground">
            Overall Progress
          </span>
          <span className="text-sm font-bold text-primary">
            {progressPercent}%
          </span>
        </div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all duration-700 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <p className="mt-2.5 text-xs text-muted-foreground">
          {completedCount} of {totalCount} modules completed across {maxLevel} levels
        </p>
      </div>
    </section>
  )
}
