import { Navbar } from "@/components/navbar"
import { LevelCard } from "@/components/level-card"
import { ModuleTracker } from "@/components/module-tracker"
import { ProjectsGrid } from "@/components/projects-grid"
import { WeeklyLog } from "@/components/weekly-log"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 lg:px-8">
        <div className="space-y-14">
          <LevelCard />
          <ModuleTracker />
          <ProjectsGrid />
          <WeeklyLog />
        </div>
      </main>

      <Footer />
    </div>
  )
}
