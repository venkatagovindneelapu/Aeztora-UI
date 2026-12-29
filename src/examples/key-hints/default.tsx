"use client"

import * as React from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { KeyHint, KeyHints } from "@/components/ui/key-hints"
import { facePhoto } from "@/lib/sample-photos"

const mail = [
  { from: "Signe Holt", line: "The boat is booked for Saturday", time: "09:12" },
  { from: "Rafael Pinto", line: "Two small changes to the contract", time: "08:47" },
  { from: "Nell Archer", line: "Photos from the opening", time: "08:15" },
  { from: "Dev Mistry", line: "Your invoice for November", time: "Yesterday" },
]

export default function KeyHintsDemo() {
  const [gone, setGone] = React.useState<string[]>([])
  const left = mail.filter((one) => !gone.includes(one.from))

  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <ul className="h-41 overflow-hidden rounded-xl border bg-card" aria-live="polite">
        {left.slice(0, 3).map((one, i) => (
          <li key={one.from} className={i ? "flex h-[3.4rem] items-center gap-3 border-t px-3 text-sm" : "flex h-[3.4rem] items-center gap-3 bg-muted px-3 text-sm"}>
            <Avatar>
              <AvatarImage src={facePhoto(one.from)} alt="" />
              <AvatarFallback>{one.from.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium">{one.from}</span>
              <span className="block truncate text-muted-foreground">{one.line}</span>
            </span>
            <span className="text-xs text-muted-foreground tabular-nums">{one.time}</span>
          </li>
        ))}
        {left.length ? null : <li className="flex h-full items-center justify-center text-sm text-muted-foreground">Nothing left to read.</li>}
      </ul>
      <KeyHints className="justify-center">
        <KeyHint keys="e" disabled={!left.length} onTrigger={() => setGone([...gone, left[0].from])}>
          Archive
        </KeyHint>
        <KeyHint keys="shift+z" disabled={!gone.length} onTrigger={() => setGone(gone.slice(0, -1))}>
          Bring back
        </KeyHint>
      </KeyHints>
    </div>
  )
}
