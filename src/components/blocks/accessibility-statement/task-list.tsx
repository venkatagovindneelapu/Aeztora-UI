import { CheckIcon, MinusIcon, XIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { findings, tasks, words, type WayId } from "./data"

const looks = {
  works: { icon: CheckIcon, tone: "text-success" },
  partly: { icon: MinusIcon, tone: "text-warning" },
  no: { icon: XIcon, tone: "text-destructive" },
}

/** What works and what does not, for one way of using the site. */
export function TaskList({ way }: { way: WayId }) {
  return (
    <ul className="border-t">
      {tasks.map((task) => {
        const finding = findings[way][task.id]
        const { icon: Icon, tone } = looks[finding.state]
        return (
          <li key={task.id} className="border-b py-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-lg font-medium text-pretty">{task.name}</h3>
              <p className={cn("flex items-center gap-1.5 text-sm font-medium", tone)}>
                <Icon className="size-4" aria-hidden />
                {words[finding.state]}
              </p>
            </div>
            <p className="mt-1 max-w-xl text-pretty text-muted-foreground">{finding.text}</p>
            {finding.until ? (
              <dl className="mt-4 grid gap-x-8 gap-y-3 border-l-2 border-foreground pl-4 text-sm @lg:grid-cols-[1fr_9rem]">
                <div>
                  <dt className="text-muted-foreground">Until then</dt>
                  <dd className="mt-0.5 text-pretty">{finding.until}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Fixed by</dt>
                  <dd className="mt-0.5">{finding.fixed}</dd>
                </div>
              </dl>
            ) : null}
          </li>
        )
      })}
    </ul>
  )
}
