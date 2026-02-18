import { Code2 } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-sidebar-border bg-sidebar text-sidebar-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary">
            <Code2 className="h-3.5 w-3.5 text-primary-foreground" />
          </div>
          <span className="text-sm font-semibold">CodexLab</span>
        </div>
        <p className="text-xs text-sidebar-foreground/50">
          Built with focus. Powered by curiosity.
        </p>
      </div>
    </footer>
  )
}
