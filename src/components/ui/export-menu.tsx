"use client"

import * as React from "react"
import { CheckIcon, DownloadIcon, RotateCcwIcon, TriangleAlertIcon, XIcon } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

type ExportFormat = { value: string; label: string; /** When to pick it. */ detail?: string }
type ExportPart = { value: string; label: string; /** Part of every file. It cannot be switched off. */ required?: boolean }
type ExportChoice = { format: string; parts: string[] }
type ExportFile = { name: string; /** Such as "2.4 MB". */ size?: string; href?: string }
type ExportRun = {
  /** Call it with a number from 0 to 1, and a word on what is happening. */
  report: (share: number, step?: string) => void
  /** Aborts when the person stops the export. */
  signal: AbortSignal
}

type Phase =
  | { name: "idle" }
  | { name: "making"; share: number; step?: string }
  | { name: "ready"; file: ExportFile }
  | { name: "failed"; reason: string; share: number }

/** Pick what goes in the file. The button then shows how far it is, and turns into the finished file. */
function ExportMenu({
  formats,
  parts = [],
  defaultFormat,
  defaultParts,
  onExport,
  label = "Export",
  align = "start",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  formats: ExportFormat[]
  /** What people can leave in or out. */
  parts?: ExportPart[]
  defaultFormat?: string
  /** Everything when left out. */
  defaultParts?: string[]
  /** Makes the file. Throw an error with a plain sentence when it goes wrong. */
  onExport: (choice: ExportChoice, run: ExportRun) => Promise<ExportFile>
  /** Text of the button. */
  label?: string
  align?: "start" | "center" | "end"
}) {
  const [open, setOpen] = React.useState(false)
  const [choice, setChoice] = React.useState<ExportChoice>({ format: defaultFormat ?? formats[0].value, parts: defaultParts ?? parts.map((part) => part.value) })
  const [phase, setPhase] = React.useState<Phase>({ name: "idle" })
  const running = React.useRef<AbortController | null>(null)
  const reduceMotion = useReducedMotion()
  const base = React.useId()

  React.useEffect(() => () => running.current?.abort(), [])

  const start = async () => {
    setOpen(false)
    running.current?.abort()
    const control = new AbortController()
    running.current = control
    let share = 0
    setPhase({ name: "making", share })
    try {
      const file = await onExport(choice, {
        signal: control.signal,
        report: (next, step) => {
          share = Math.min(1, Math.max(0, next))
          if (!control.signal.aborted) setPhase({ name: "making", share, step })
        },
      })
      if (!control.signal.aborted) setPhase({ name: "ready", file })
    } catch (error) {
      if (!control.signal.aborted) setPhase({ name: "failed", share, reason: error instanceof Error ? error.message : "The file could not be made." })
    }
  }
  const reset = () => {
    running.current?.abort()
    setPhase({ name: "idle" })
  }

  const swap = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 8 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: reduceMotion ? 0 : -8 },
    transition: { duration: 0.16 },
  }
  const format = formats.find((item) => item.value === choice.format)!
  const share = phase.name === "making" || phase.name === "failed" ? phase.share : phase.name === "ready" ? 1 : 0

  return (
    <div data-slot="export-menu" data-phase={phase.name} className={cn("text-sm", className)} {...props}>
      <span role="status" className="sr-only">
        {phase.name === "making" ? `Making the ${format.label} file` : phase.name === "ready" ? `${phase.file.name} is ready` : phase.name === "failed" ? phase.reason : ""}
      </span>
      <AnimatePresence initial={false} mode="wait">
        {phase.name === "idle" ? (
          <motion.div key="idle" {...swap}>
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger render={<Button variant="outline" />}>
                <DownloadIcon data-icon="inline-start" />
                {label}
              </PopoverTrigger>
              <PopoverContent align={align} className="w-76 gap-0 p-0">
                <div className="p-3">
                  <PopoverTitle id={`${base}-format`}>Kind of file</PopoverTitle>
                  <RadioGroup aria-labelledby={`${base}-format`} value={choice.format} onValueChange={(value) => setChoice({ ...choice, format: String(value) })} className="mt-2 gap-1">
                    {formats.map((item) => (
                      <label key={item.value} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-2.5 py-1.5 ring-1 ring-transparent transition-colors hover:bg-muted/60 has-data-checked:bg-muted has-data-checked:ring-foreground/10">
                        <RadioGroupItem value={item.value} />
                        <span className="min-w-0">
                          <span className="block font-medium">{item.label}</span>
                          {item.detail ? <span className="block text-xs text-muted-foreground">{item.detail}</span> : null}
                        </span>
                      </label>
                    ))}
                  </RadioGroup>
                </div>
                {parts.length ? (
                  <fieldset className="border-t px-3 py-2.5">
                    <legend className="sr-only">What goes in</legend>
                    {parts.map((part) => (
                      <label key={part.value} className="flex h-8 items-center gap-2.5 px-2.5 has-disabled:text-muted-foreground">
                        <Checkbox
                          checked={part.required || choice.parts.includes(part.value)}
                          disabled={part.required}
                          onCheckedChange={(on) => setChoice({ ...choice, parts: parts.map((item) => item.value).filter((value) => (value === part.value ? on : choice.parts.includes(value))) })}
                        />
                        {part.label}
                      </label>
                    ))}
                  </fieldset>
                ) : null}
                <div className="border-t bg-muted/50 p-2">
                  <Button className="w-full" onClick={start}>
                    Make {format.label} file
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          </motion.div>
        ) : (
          <motion.div key="run" {...swap} className="relative flex min-h-10 w-full max-w-80 min-w-64 items-center overflow-hidden rounded-lg bg-card shadow-raised ring-1 ring-foreground/10">
            <span
              aria-hidden
              className={cn("absolute inset-0 origin-left transition-[transform,background-color,opacity] duration-300 ease-out motion-reduce:transition-none", phase.name === "failed" ? "bg-destructive/12" : "bg-brand/14", phase.name === "ready" && "opacity-0")}
              style={{ transform: `scaleX(${share})` }}
            />
            <div
              role={phase.name === "making" ? "progressbar" : undefined}
              aria-label={phase.name === "making" ? `Making the ${format.label} file` : undefined}
              aria-valuemin={phase.name === "making" ? 0 : undefined}
              aria-valuemax={phase.name === "making" ? 100 : undefined}
              aria-valuenow={phase.name === "making" ? Math.round(share * 100) : undefined}
              className="relative min-w-0 flex-1 py-1.5 pl-3"
            >
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div key={phase.name} {...swap} className="flex items-center gap-2">
                  {phase.name === "making" ? (
                    <>
                      <span className="w-9 shrink-0 font-medium tabular-nums">{Math.round(share * 100)}%</span>
                      <span className="truncate text-muted-foreground">{phase.step ?? `Making the ${format.label} file`}</span>
                    </>
                  ) : phase.name === "ready" ? (
                    <>
                      <CheckIcon aria-hidden className="size-4 shrink-0 text-success" />
                      <span className="truncate font-medium">{phase.file.name}</span>
                      {phase.file.size ? <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{phase.file.size}</span> : null}
                    </>
                  ) : (
                    <>
                      <TriangleAlertIcon aria-hidden className="size-4 shrink-0 text-destructive" />
                      <span className="leading-5 text-pretty">{phase.reason}</span>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="relative flex shrink-0 items-center gap-0.5 px-1">
              {phase.name === "ready" ? (
                <Button size="sm" nativeButton={false} render={<a href={phase.file.href ?? "#"} download={phase.file.name} />}>
                  Download
                </Button>
              ) : null}
              {phase.name === "failed" ? (
                <Button size="sm" variant="outline" onClick={start}>
                  <RotateCcwIcon data-icon="inline-start" />
                  Try again
                </Button>
              ) : null}
              <Button size="icon" variant="ghost" aria-label={phase.name === "making" ? "Stop" : "Close"} onClick={reset} className="text-muted-foreground">
                <XIcon />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export { ExportMenu, type ExportChoice, type ExportFile, type ExportFormat, type ExportPart, type ExportRun }
