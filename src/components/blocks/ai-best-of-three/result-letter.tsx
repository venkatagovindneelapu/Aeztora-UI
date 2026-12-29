"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { CheckIcon, CopyIcon, PencilIcon } from "lucide-react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

import { models, parts, type ModelId } from "./data"

export type Picks = Partial<Record<string, ModelId>>

const wordsIn = (text: string) => text.split(/\s+/).filter(Boolean).length

/** Your own answer, put together from the parts you took. */
export function ResultLetter({ picks, edits, onEdit }: { picks: Picks; edits: Record<string, string>; onEdit: (id: string, text: string) => void }) {
  const calm = useReducedMotion()
  const [writing, setWriting] = React.useState(false)
  const [copied, setCopied] = React.useState(false)

  const chosen = parts.flatMap((part) => {
    const from = picks[part.id]
    return from ? [{ part, from, text: edits[part.id] ?? part.texts[from] }] : []
  })
  const words = chosen.reduce((sum, item) => sum + wordsIn(item.text), 0)
  const missing = parts.length - chosen.length

  async function copy() {
    await navigator.clipboard?.writeText(chosen.map((item) => item.text).join("\n\n")).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="flex flex-col bg-card shadow-floating ring-1 ring-foreground/10">
      <div className="flex items-center justify-between gap-3 px-5 pt-5">
        <h3 className="font-heading text-lg font-semibold">Your answer</h3>
        <span className="text-sm text-muted-foreground tabular-nums">{words} words</span>
      </div>
      {/* How much of the text each model wrote. */}
      <div className="mt-3 flex h-1.5 gap-px px-5" role="img" aria-label={models.map((model) => `${model.name}: ${chosen.filter((item) => item.from === model.id).length} parts`).join(", ")}>
        {parts.map((part) => (
          <span key={part.id} className={picks[part.id] ? "flex-1 bg-foreground" : "flex-1 bg-foreground/15"} />
        ))}
      </div>
      <div className="flex-1 space-y-4 p-5 text-[0.95rem]/relaxed">
        {parts.map((part) => {
          const item = chosen.find((entry) => entry.part.id === part.id)
          if (!item)
            return (
              <p key={part.id} className="border border-dashed px-3 py-4 text-sm text-muted-foreground">
                {part.name}: not chosen yet
              </p>
            )
          return (
            <div key={part.id} className="grid grid-cols-[1rem_minmax(0,1fr)] gap-3">
              <span className="pt-1 font-mono text-xs text-muted-foreground" title={models.find((model) => model.id === item.from)?.name}>
                {item.from}
              </span>
              {writing ? (
                <Textarea aria-label={part.name} value={item.text} onChange={(event) => onEdit(part.id, event.target.value)} className="min-h-24 text-[0.95rem]/relaxed" />
              ) : (
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.p
                    key={item.from}
                    initial={calm ? false : { opacity: 0, x: -28 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", duration: 0.45, bounce: 0.1 }}
                  >
                    {item.text}
                  </motion.p>
                </AnimatePresence>
              )}
            </div>
          )
        })}
      </div>
      <div className="flex items-center gap-2 border-t p-3">
        <Button disabled={missing > 0} onClick={copy}>
          {copied ? <CheckIcon data-icon="inline-start" /> : <CopyIcon data-icon="inline-start" />}
          {copied ? "Copied" : "Copy letter"}
        </Button>
        <Button variant="ghost" aria-pressed={writing} onClick={() => setWriting(!writing)}>
          <PencilIcon data-icon="inline-start" />
          {writing ? "Done" : "Edit"}
        </Button>
        <span role="status" className="ml-auto pr-2 text-xs text-muted-foreground">
          {missing ? `${missing} to go` : "Complete"}
        </span>
      </div>
    </div>
  )
}
