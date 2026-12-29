"use client"

import * as React from "react"
import { RotateCcwIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LineReveal } from "@/components/ui/line-reveal"

export default function LineRevealDemo() {
  const [round, setRound] = React.useState(0)
  return (
    <div className="flex w-full max-w-xl flex-col gap-6">
      <LineReveal
        key={round}
        render={<h2 />}
        className="font-heading text-4xl leading-[1.05] font-semibold tracking-tight sm:text-5xl"
      >
        Small wooden houses that stay warm on almost nothing.
      </LineReveal>
      <div className="flex items-center justify-between gap-4 border-t pt-4 text-sm text-muted-foreground">
        <span>Built in Lofoten since 1998</span>
        <Button variant="outline" size="sm" onClick={() => setRound(round + 1)}>
          <RotateCcwIcon data-icon="inline-start" />
          Play again
        </Button>
      </div>
    </div>
  )
}
