"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { PencilIcon, PlusIcon, Undo2Icon, XIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Tray, TrayAction, TrayDescription, TrayFooter, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

type Memory = {
  id: string
  /** What is remembered, as a short sentence. */
  text: string
  /** Where it came from, such as "From a chat on 3 December". */
  source?: string
}

/** Everything an assistant remembers. Forgetting waits a moment, so people can take it back. */
function MemoryList({
  title = "Memory",
  memories,
  onMemoriesChange,
  enabled = true,
  onEnabledChange,
  undoSeconds = 5,
  makeId = (text) => text,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Tray>, "title" | "children"> & {
  title?: React.ReactNode
  memories: Memory[]
  /** Called with the new list after an edit, an addition, or when the time to undo is over. */
  onMemoriesChange: (memories: Memory[]) => void
  /** False when memory is paused. */
  enabled?: boolean
  /** Shows the switch. */
  onEnabledChange?: (enabled: boolean) => void
  /** How long a forgotten line can be brought back. */
  undoSeconds?: number
  /** Makes the id for a new memory. */
  makeId?: (text: string) => string
}) {
  const calm = useReducedMotion()
  const [leaving, setLeaving] = React.useState<string[]>([])
  const [editing, setEditing] = React.useState<string>()
  const [draft, setDraft] = React.useState("")
  const kept = memories.length - leaving.length

  function add(event: React.FormEvent) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    onMemoriesChange([{ id: makeId(text), text }, ...memories.filter((memory) => memory.id !== makeId(text))])
    setDraft("")
  }

  return (
    <Tray data-slot="memory-list" data-paused={enabled ? undefined : ""} className={cn("w-full", className)} {...props}>
      <TrayHeader>
        <TrayTitle>{title}</TrayTitle>
        <TrayDescription aria-live="polite">{enabled ? (kept === 1 ? "1 thing" : `${kept} things`) : "Paused"}</TrayDescription>
        {onEnabledChange ? (
          <TrayAction>
            <Switch checked={enabled} onCheckedChange={onEnabledChange} aria-label="Use memory" />
          </TrayAction>
        ) : null}
      </TrayHeader>

      <TraySheet className="overflow-hidden p-0">
        <form onSubmit={add} className="flex items-center gap-1 border-b py-1 pr-1 pl-3">
          <input
            aria-label="Something to remember"
            placeholder="Something to remember"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            className="h-8 min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground pointer-coarse:text-base"
          />
          <Button type="submit" variant="ghost" size="icon" aria-label="Remember this" disabled={!draft.trim()}>
            <PlusIcon />
          </Button>
        </form>
        {memories.length === 0 ? <p className="px-3 py-6 text-center text-muted-foreground">Nothing is remembered yet.</p> : null}
        <ul className={cn("divide-y transition-opacity", !enabled && "opacity-60")}>
          <AnimatePresence initial={false}>
            {memories.map((memory) => (
              <motion.li
                key={memory.id}
                layout={calm ? false : "position"}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ type: "spring", duration: calm ? 0 : 0.35, bounce: 0 }}
                className="group/memory relative overflow-hidden"
              >
                {leaving.includes(memory.id) ? (
                  <Leaving
                    text={memory.text}
                    seconds={undoSeconds}
                    onUndo={() => setLeaving(leaving.filter((id) => id !== memory.id))}
                    onEnd={() => {
                      setLeaving((now) => now.filter((id) => id !== memory.id))
                      onMemoriesChange(memories.filter((item) => item.id !== memory.id))
                    }}
                  />
                ) : editing === memory.id ? (
                  <Edit
                    text={memory.text}
                    onEnd={(text) => {
                      setEditing(undefined)
                      if (text && text !== memory.text)
                        onMemoriesChange(memories.map((item) => (item.id === memory.id ? { ...item, text } : item)))
                    }}
                  />
                ) : (
                  <div className="flex min-h-12 items-center gap-2 py-1.5 pr-1.5 pl-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-pretty">{memory.text}</p>
                      {memory.source ? <p className="text-xs text-muted-foreground">{memory.source}</p> : null}
                    </div>
                    <span className="flex shrink-0 text-muted-foreground">
                      <Button variant="ghost" size="icon" aria-label={`Edit: ${memory.text}`} onClick={() => setEditing(memory.id)}>
                        <PencilIcon />
                      </Button>
                      <Button variant="ghost" size="icon" aria-label={`Forget: ${memory.text}`} onClick={() => setLeaving([...leaving, memory.id])}>
                        <XIcon />
                      </Button>
                    </span>
                  </div>
                )}
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </TraySheet>
      <TrayFooter>{enabled ? "Used in every new chat" : "Nothing here is used until you turn it on"}</TrayFooter>
    </Tray>
  )
}

/** A line that is about to go, with the time left as a thin bar. */
function Leaving({ text, seconds, onUndo, onEnd }: { text: string; seconds: number; onUndo: () => void; onEnd: () => void }) {
  const undo = React.useRef<HTMLButtonElement>(null)
  const end = React.useEffectEvent(onEnd)
  const [held, setHeld] = React.useState(false)

  React.useEffect(() => undo.current?.focus(), [])

  // Pointing at the line holds the clock.
  React.useEffect(() => {
    if (held) return
    const timer = setTimeout(() => end(), seconds * 1000)
    return () => clearTimeout(timer)
  }, [held, seconds])

  return (
    <div
      role="status"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      className="relative flex min-h-12 items-center gap-2 bg-muted/60 py-1.5 pr-1.5 pl-3 text-muted-foreground"
    >
      <p className="min-w-0 flex-1 truncate">
        Forgotten: <span className="line-through">{text}</span>
      </p>
      <Button ref={undo} variant="outline" onClick={onUndo}>
        <Undo2Icon data-icon="inline-start" />
        Undo
      </Button>
      <motion.span
        key={String(held)}
        aria-hidden
        initial={{ scaleX: 1 }}
        animate={{ scaleX: held ? 1 : 0 }}
        transition={{ duration: held ? 0 : seconds, ease: "linear" }}
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-foreground/40"
      />
    </div>
  )
}

function Edit({ text, onEnd }: { text: string; onEnd: (text?: string) => void }) {
  const [value, setValue] = React.useState(text)
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        onEnd(value.trim())
      }}
      className="flex min-h-12 items-center gap-1.5 px-1.5"
    >
      <Input
        autoFocus
        aria-label="Change this memory"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") onEnd()
        }}
      />
      <Button type="submit" disabled={!value.trim()}>
        Save
      </Button>
    </form>
  )
}

export { MemoryList, type Memory }
