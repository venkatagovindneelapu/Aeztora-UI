"use client"

import * as React from "react"

import { firstBeds, firstJobs } from "./data"
import { GardenPlan } from "./garden-plan"
import { OneNav } from "./one-nav"
import { BasketPage, JobsPage, PeoplePage } from "./other-pages"

export function SidebarBottomBar({ current = "beds" }: { current?: string }) {
  const [page, setPage] = React.useState(current)
  const [beds, setBeds] = React.useState(firstBeds)
  const [jobs, setJobs] = React.useState(firstJobs)
  const [typing, setTyping] = React.useState(0)

  return (
    <div className="flex h-svh min-h-160 flex-col-reverse overflow-hidden bg-background text-foreground md:flex-row">
      <OneNav
        page={page}
        counts={{
          beds: beds.filter((bed) => bed.dry >= 2).length,
          jobs: jobs.filter((job) => !job.done).length,
          basket: beds.filter((bed) => bed.ripe).length,
        }}
        onPage={setPage}
        onAdd={() => {
          setPage("jobs")
          setTyping(typing + 1)
        }}
      />
      <main key={page} className="min-h-0 min-w-0 flex-1 overflow-y-auto">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-8 sm:py-10">
          {page === "beds" ? <GardenPlan beds={beds} onWater={(ids) => setBeds(beds.map((bed) => (ids.includes(bed.id) ? { ...bed, dry: 0 } : bed)))} /> : null}
          {page === "jobs" ? (
            <JobsPage
              jobs={jobs}
              typing={typing}
              onToggle={(id) => setJobs(jobs.map((job) => (job.id === id ? { ...job, done: !job.done } : job)))}
              onAdd={(what) => setJobs([{ id: jobs.length + 1, what, who: "Nobody yet" }, ...jobs])}
            />
          ) : null}
          {page === "basket" ? <BasketPage beds={beds} onPick={(id) => setBeds(beds.map((bed) => (bed.id === id ? { ...bed, ripe: undefined } : bed)))} /> : null}
          {page === "people" ? <PeoplePage /> : null}
        </div>
      </main>
    </div>
  )
}
