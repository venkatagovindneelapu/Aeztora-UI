import { Boot } from "./boot"
import { dayName, type RepairId } from "./schedule"

export function BenchPiece({
  jobs,
  picked,
}: {
  jobs: { day: number; text: string }[]
  picked: RepairId[]
}) {
  return (
    <>
      <div className="px-4 py-6">
        <Boot picked={picked} className="mx-auto w-full max-w-60" />
      </div>
      <ol className="divide-y border-t">
        {jobs.map((job) => (
          <li key={job.day} className="flex gap-3 px-4 py-2.5">
            <span className="w-9 shrink-0 text-muted-foreground">
              {dayName(job.day).slice(0, 3)}
            </span>
            {job.text}
          </li>
        ))}
      </ol>
    </>
  )
}
