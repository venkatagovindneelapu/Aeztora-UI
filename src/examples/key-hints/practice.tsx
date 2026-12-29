"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { KeyHint } from "@/components/ui/key-hints"
import { cn } from "@/lib/utils"

const lesson = [
  { keys: "b", name: "Cut the clip here" },
  { keys: "shift+left", name: "Back one second" },
  { keys: "alt+m", name: "Mute this track" },
]

export default function KeyHintsPractice() {
  const [done, setDone] = React.useState<string[]>([])
  return (
    <div className="w-full max-w-sm">
      <div className="flex h-8 items-center justify-between text-sm">
        <span className="font-medium">Try them now</span>
        {done.length ? (
          <Button size="sm" variant="ghost" onClick={() => setDone([])}>Start over</Button>
        ) : (
          <span className="text-muted-foreground">On your keyboard</span>
        )}
      </div>
      <ul className="mt-2 divide-y border-y">
        {lesson.map((step) => {
          const ready = done.includes(step.keys)
          return (
            <li key={step.keys} className={cn("py-2.5", ready && "bg-muted/40")}>
              <KeyHint
                keys={step.keys}
                done={ready}
                onTrigger={() => setDone((now) => (now.includes(step.keys) ? now : [...now, step.keys]))}
                className="w-full px-1 [&>span:first-child]:w-28"
              >
                {step.name}
              </KeyHint>
            </li>
          )
        })}
      </ul>
      <p className="mt-3 text-xs text-muted-foreground tabular-nums" aria-live="polite">
        {done.length === lesson.length ? "That is all of them. You are ready." : `${done.length} of ${lesson.length} done`}
      </p>
    </div>
  )
}
