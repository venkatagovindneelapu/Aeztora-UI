"use client"

import * as React from "react"
import { PauseIcon, PlayIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Pattern } from "@/components/ui/pattern"
import { samplePhoto } from "@/lib/sample-photos"

const LENGTH = 252
const stamp = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`

/** The film waits for permission. This is where a visitor feels what the banner was about. */
export function Film({ allowed, onAllow }: { allowed: boolean; onAllow: () => void }) {
  const [playing, setPlaying] = React.useState(false)
  const [time, setTime] = React.useState(0)
  const running = allowed && playing

  React.useEffect(() => {
    if (!running) return
    const timer = setInterval(() => setTime((now) => (now >= LENGTH ? 0 : now + 1)), 1000)
    return () => clearInterval(timer)
  }, [running])

  return (
    <div className="dark w-full overflow-hidden rounded-xl bg-background text-foreground shadow-raised ring-1 ring-foreground/10">
      <img src={samplePhoto("bread")} alt="" className="block aspect-video w-full object-cover" />
      {allowed ? (
        <div className="flex min-h-13 items-center gap-3 border-t bg-card px-3 py-2">
          <Button autoFocus={playing} size="icon" variant="ghost" aria-label={playing ? "Pause the film" : "Play the film"} onClick={() => setPlaying(!playing)}>
            {playing ? <PauseIcon className="fill-current" /> : <PlayIcon className="fill-current" />}
          </Button>
          <div aria-hidden className="h-1 flex-1 overflow-hidden rounded-xs bg-foreground/15">
            <div className="h-full bg-foreground" style={{ width: `${(time / LENGTH) * 100}%` }} />
          </div>
          <span className="text-xs text-muted-foreground tabular-nums">
            {stamp(time)} / {stamp(LENGTH)}
          </span>
        </div>
      ) : (
        <div className="relative border-t bg-card">
          <Pattern variant="diagonal" size={7} fade="left" />
          <div className="relative flex min-h-13 flex-wrap items-center justify-between gap-x-6 gap-y-2.5 px-3 py-2.5 pl-4">
            <p className="text-sm">
              <span className="font-medium">This film needs video cookies.</span>{" "}
              <span className="text-muted-foreground">4 minutes, shaping by hand.</span>
            </p>
            <Button
              size="sm"
              onClick={() => {
                onAllow()
                setPlaying(true)
              }}
            >
              Allow and play
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
