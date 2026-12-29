"use client"

import * as React from "react"
import { AnimatePresence, animate, motion, useInView, useMotionValue } from "motion/react"
import { ChevronDownIcon, ChevronUpIcon, PauseIcon, PlayIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { Button } from "@/components/ui/button"

type Headline = {
  /** A stable name for this line. */
  id: string
  /** The headline. */
  text: string
  /** A short word or a time in front of it. */
  tag?: string
  /** Where it leads. */
  href?: string
}

/** One headline at a time. The line under it shows how long this one stays. */
function HeadlineTicker({
  items,
  label = "Breaking",
  every = 5000,
  defaultPaused = false,
  className,
  ...props
}: Omit<React.ComponentProps<"section">, "children"> & {
  /** The headlines, in order. */
  items: Headline[]
  /** The word at the start of the line. */
  label?: string
  /** How long each headline stays, in milliseconds. */
  every?: number
  /** Start standing still. */
  defaultPaused?: boolean
}) {
  const calm = useReducedMotion()
  const root = React.useRef<HTMLElement>(null)
  const inView = useInView(root)
  const [at, setAt] = React.useState({ index: 0, way: 1 })
  const [paused, setPaused] = React.useState(defaultPaused)
  const [held, setHeld] = React.useState(false)
  const past = useMotionValue(0)
  const count = items.length
  const item = items[at.index % count]
  const runs = !paused && !calm && count > 1

  const go = React.useCallback(
    (way: 1 | -1) => {
      past.set(0)
      setAt((now) => ({ index: (now.index + way + count) % count, way }))
    },
    [count, past]
  )

  React.useEffect(() => {
    if (!runs || held || !inView) return
    const run = animate(past, 1, {
      duration: ((1 - past.get()) * every) / 1000,
      ease: "linear",
      onComplete: () => go(1),
    })
    return () => run.stop()
  }, [runs, held, inView, every, past, go, at.index])

  if (!item) return null

  return (
    <section
      ref={root}
      aria-label={label}
      aria-roledescription="carousel"
      data-slot="headline-ticker"
      data-paused={runs && !held ? undefined : ""}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(event) => event.target.matches(":focus-visible") && setHeld(true)}
      onBlur={() => setHeld(false)}
      className={cn("@container relative w-full overflow-hidden rounded-lg border bg-card text-sm text-card-foreground shadow-raised", className)}
      {...props}
    >
      <div className="flex min-h-11 items-stretch @max-lg:flex-wrap">
      <p className="flex h-11 shrink-0 items-center gap-2 bg-foreground px-3 font-medium text-background">
        <span aria-hidden className={cn("size-1.5 rounded-full bg-background", runs && !held && inView && "animate-pulse")} />
        {label}
      </p>
      {/* It speaks only while it stands still. Lines that change by themselves would interrupt a screen reader. */}
      <div aria-live={runs && !held ? "off" : "polite"} className="relative min-w-0 flex-1 overflow-hidden @max-lg:order-last @max-lg:h-16 @max-lg:basis-full @max-lg:border-t">
        <AnimatePresence initial={false} custom={at.way}>
          <motion.div
            key={item.id}
            custom={at.way}
            variants={{
              enter: (way: number) => ({ y: calm ? 0 : `${way * 100}%`, opacity: calm ? 1 : 0 }),
              stay: { y: 0, opacity: 1 },
              leave: (way: number) => ({ y: calm ? 0 : `${way * -100}%`, opacity: 0 }),
            }}
            initial="enter"
            animate="stay"
            exit="leave"
            transition={calm ? { duration: 0 } : { duration: 0.35, ease: [0.3, 0, 0.1, 1] }}
            className="absolute inset-0 flex items-center gap-2.5 px-3 @max-lg:items-start @max-lg:pt-2.5"
          >
            {item.tag ? <span className="shrink-0 text-muted-foreground tabular-nums">{item.tag}</span> : null}
            {item.href ? (
              <a href={item.href} title={item.text} className="line-clamp-2 rounded-sm font-medium text-pretty underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50">
                {item.text}
              </a>
            ) : (
              <span title={item.text} className="line-clamp-2 font-medium text-pretty">
                {item.text}
              </span>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="ml-auto flex h-11 shrink-0 items-center gap-0.5 px-1.5">
        <span aria-hidden className="mr-1 text-xs text-muted-foreground tabular-nums">
          {(at.index % count) + 1}/{count}
        </span>
        {calm ? null : (
          <Button data-slot="headline-ticker-pause" variant="ghost" size="icon" aria-label={paused ? "Play" : "Pause"} onClick={() => setPaused(!paused)}>
            {paused ? <PlayIcon /> : <PauseIcon />}
          </Button>
        )}
        <Button variant="ghost" size="icon" aria-label="Headline before" onClick={() => go(-1)}>
          <ChevronUpIcon />
        </Button>
        <Button variant="ghost" size="icon" aria-label="Next headline" onClick={() => go(1)}>
          <ChevronDownIcon />
        </Button>
      </div>
      </div>
      {runs ? <motion.span aria-hidden style={{ scaleX: past }} className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand" /> : null}
    </section>
  )
}

export { HeadlineTicker, type Headline }
