"use client"

import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import type { Print as PrintData } from "./data"
import { Print } from "./print"

/** The newest saved post that has no stack yet, with one button for every place it could go. */
export function LoosePile({ loose, stacks, onFile, onNew }: { loose: PrintData[]; stacks: { id: string; name: string }[]; onFile: (stack: string) => void; onNew: () => void }) {
  const top = loose[0]
  return (
    <div className="grid items-center gap-x-10 gap-y-6 rounded-xl border bg-card/50 p-4 sm:grid-cols-[13rem_1fr] sm:p-6 lg:grid-cols-[16rem_1fr]">
      <div className="relative mx-auto aspect-4/3 w-full max-w-60">
        {loose
          .slice(0, 3)
          .reverse()
          .map((print) => {
            const depth = loose.indexOf(print)
            return <Print key={print.id} print={print} turn={[-2, 4, -7][depth]} className="absolute inset-0" />
          })}
      </div>
      <div className="min-w-0">
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {loose.length} loose {loose.length === 1 ? "print" : "prints"}
        </p>
        <p className="mt-1 font-heading text-2xl font-semibold tracking-tight text-balance">{top.title}</p>
        <p className="text-sm text-muted-foreground">Saved from {top.by}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {stacks.map((stack) => (
            <Button key={stack.id} variant="outline" onClick={() => onFile(stack.id)}>
              {stack.name}
              <ArrowRightIcon />
            </Button>
          ))}
          <Button variant="ghost" onClick={onNew}>
            A new stack
          </Button>
        </div>
      </div>
    </div>
  )
}
