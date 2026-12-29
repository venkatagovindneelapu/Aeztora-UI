"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import { labels, say, type Settings } from "./data"

/** Comes up as soon as something differs, and says what. */
export function SaveBar({ saved, settings, isReady, onSave, onUndo }: { saved: Settings; settings: Settings; isReady: boolean; onSave: () => void; onUndo: () => void }) {
  const [wasSaved, setWasSaved] = React.useState(false)
  const changes = (Object.keys(labels) as (keyof Settings)[]).filter((key) => saved[key] !== settings[key])

  return (
    <div className="sticky bottom-0 z-10">
      <p className="sr-only" role="status">{changes.length ? `${changes.length} changes not saved` : wasSaved ? "Saved" : ""}</p>
      <AnimatePresence initial={false}>
        {changes.length ? (
          <motion.div key="bar" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ type: "spring", duration: 0.3, bounce: 0.1 }} className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-b-lg border-t bg-popover px-4 py-3 shadow-floating ring-1 ring-foreground/10">
            <ul className="flex min-w-0 flex-1 flex-wrap gap-x-5 gap-y-1 text-sm">
              {changes.map((key) => (
                <li key={key} className="flex min-w-0 items-center gap-1.5">
                  <span className="text-muted-foreground">{labels[key]}</span>
                  <s className="max-w-40 truncate text-muted-foreground">{say(key, saved[key])}</s>
                  <ArrowRightIcon role="img" aria-label="becomes" className="size-3 shrink-0 text-muted-foreground" />
                  <span className="max-w-40 truncate font-medium">{say(key, settings[key]) || "Empty"}</span>
                </li>
              ))}
            </ul>
            <div className="flex gap-2">
              <Button variant="ghost" onClick={onUndo}>Undo</Button>
              <Button disabled={!isReady} onClick={() => { onSave(); setWasSaved(true) }}>Save settings</Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
