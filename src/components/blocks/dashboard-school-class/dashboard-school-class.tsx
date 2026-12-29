"use client"

import * as React from "react"

import { NumberTicker } from "@/components/ui/number-ticker"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"

import { classLine, last, learners, orders, PASS, skills, type OrderId, type SkillId } from "./data"
import { LearnerTile } from "./learner-tile"
import { ScoreLine } from "./score-line"

export function DashboardSchoolClass() {
  const [skill, setSkill] = React.useState<SkillId>("listening")
  const [order, setOrder] = React.useState<OrderId>("help")
  const [open, setOpen] = React.useState<string | null>(null)
  const [pointed, setPointed] = React.useState<string | null>(null)
  const [notes, setNotes] = React.useState<Record<string, string>>({ "omar-farah": "Radio news at home, ten minutes a day." })

  const all = classLine(skill)
  const passing = learners.filter((item) => last(item.scores[skill]) >= PASS).length
  const sorted = [...learners].sort(orders[order].sort(skill))

  return (
    <section aria-labelledby="class-title" className="@container mx-auto w-full max-w-360 px-4 py-6 sm:px-6 lg:py-10">
      <header className="grid items-end gap-x-14 gap-y-6 pb-8 @4xl:grid-cols-[auto_minmax(0,1fr)]">
        <div>
          <h1 id="class-title" className="text-sm text-muted-foreground">Norwegian for work, Tuesday evenings</h1>
          <p className="mt-1 font-heading text-4xl font-semibold tracking-tight sm:text-5xl" aria-live="polite">
            <NumberTicker value={passing} /> of {learners.length} would pass
          </p>
          <SegmentedControl aria-label="Skill" className="mt-5 max-w-full flex-wrap" value={skill} onValueChange={(next) => setSkill(next as SkillId)}>
            {skills.map((item) => <SegmentedControlItem key={item.id} value={item.id}>{item.name}</SegmentedControlItem>)}
          </SegmentedControl>
        </div>
        <ScoreLine skill={skill} mean={last(all)} active={pointed} onPoint={setPointed} onOpen={setOpen} />
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3 pb-3">
        <p className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><i aria-hidden className="h-0.5 w-4 bg-chart-1" />Learner</span>
          <span className="flex items-center gap-1.5"><i aria-hidden className="h-0.5 w-4 bg-foreground/25" />Class</span>
          <span className="flex items-center gap-1.5"><i aria-hidden className="h-px w-4 bg-foreground/40" />Pass mark</span>
        </p>
        <SegmentedControl aria-label="Order" size="sm" value={order} onValueChange={(next) => setOrder(next as OrderId)}>
          {(Object.keys(orders) as OrderId[]).map((id) => <SegmentedControlItem key={id} value={id}>{orders[id].name}</SegmentedControlItem>)}
        </SegmentedControl>
      </div>

      <ul className="grid grid-flow-dense grid-cols-2 border-t border-l @xl:grid-cols-3 @3xl:grid-cols-4 @5xl:grid-cols-6">
        {sorted.map((learner) => (
          <LearnerTile
            key={learner.id}
            learner={learner}
            skill={skill}
            all={all}
            open={open === learner.id}
            lit={pointed === learner.id}
            note={notes[learner.id] ?? ""}
            onOpen={(next) => setOpen(next ? learner.id : null)}
            onPoint={(on) => setPointed(on ? learner.id : null)}
            onNote={(note) => setNotes({ ...notes, [learner.id]: note })}
          />
        ))}
      </ul>
    </section>
  )
}
