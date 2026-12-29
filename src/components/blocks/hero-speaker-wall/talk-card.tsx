"use client"

import { CheckIcon, PlusIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { Button } from "@/components/ui/button"
import { facePhoto } from "@/lib/sample-photos"

import type { Speaker } from "./programme"

/** The person behind the name: a face, a talk, a time, and a place in your plan. */
export function TalkCard({ speaker, planned, calm, onPlan }: { speaker: Speaker; planned: boolean; calm: boolean; onPlan: () => void }) {
  return (
    <div className="grid min-h-40 grid-cols-[auto_minmax(0,1fr)] items-start gap-x-5 gap-y-4 sm:gap-x-7 md:grid-cols-[auto_minmax(0,1fr)_auto]">
      <div className="relative size-28 overflow-hidden bg-muted sm:size-40">
        <AnimatePresence initial={false}>
          <motion.img
            key={speaker.name}
            src={facePhoto(speaker.name)}
            alt={speaker.name}
            initial={calm ? false : { y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: calm ? 0 : "-30%" }}
            transition={{ duration: calm ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 size-full object-cover"
          />
        </AnimatePresence>
      </div>
      <div className="min-w-0">
        <p className="text-sm text-muted-foreground">
          {speaker.name}, {speaker.job.toLowerCase()}
        </p>
        <h2 className="mt-1 font-heading text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl">{speaker.talk}</h2>
        <p className="mt-2 max-w-xl text-pretty text-muted-foreground max-sm:text-sm">{speaker.text}</p>
      </div>
      <div className="col-span-2 flex items-center gap-5 md:col-span-1 md:flex-col md:items-end">
        <p className="text-sm md:text-right">
          <span className="text-2xl font-semibold tracking-tight tabular-nums">{speaker.at}</span>
          <br />
          <span className="text-muted-foreground">
            {speaker.day === "thu" ? "Thursday" : "Friday"}, {speaker.room}
          </span>
        </p>
        <Button size="lg" variant={planned ? "secondary" : "outline"} aria-pressed={planned} onClick={onPlan} className="max-md:ml-auto">
          {planned ? <CheckIcon data-icon="inline-start" /> : <PlusIcon data-icon="inline-start" />}
          {planned ? "In your plan" : "Add to plan"}
        </Button>
      </div>
    </div>
  )
}
