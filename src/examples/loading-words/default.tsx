"use client"

import * as React from "react"
import { RotateCcwIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LoadingWords } from "@/components/ui/loading-words"
import { samplePhoto } from "@/lib/sample-photos"

const words = [
  "Warming up the oven",
  "Asking the baker",
  "Counting the crumbs",
  "Letting the dough rest",
  "Folding the paper bags",
  "Finding the good knife",
]

export default function LoadingWordsDemo() {
  const [run, setRun] = React.useState(0)

  return (
    <div className="flex w-full max-w-md items-stretch overflow-hidden rounded-xl bg-card shadow-raised ring-1 ring-foreground/10">
      {/* Sample photo. Put your own in its place. */}
      <img src={samplePhoto("bread")} alt="A loaf of bread" className="w-24 object-cover sm:w-32" />
      <div className="flex @container min-w-0 flex-1 flex-col justify-between gap-8 p-4">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          Today at Oat & Ember
          <Button size="icon" variant="ghost" aria-label="Start again" onClick={() => setRun(run + 1)}>
            <RotateCcwIcon />
          </Button>
        </div>
        <LoadingWords key={run} words={words} last="Almost there, thanks for waiting" className="font-heading font-medium @xs:text-lg" />
      </div>
    </div>
  )
}
