"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { ChevronLeftIcon, ChevronRightIcon, XIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Button } from "@/components/ui/button"

type Hotspot = {
  /** Distance from the left edge, in percent of the picture. */
  x: number
  /** Distance from the top edge, in percent. */
  y: number
  title: string
  text?: React.ReactNode
  /** Something for the right end of the note, such as a price or a link. */
  detail?: React.ReactNode
}

const MOVE = { type: "spring", stiffness: 130, damping: 24 } as const
const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value))

/** A picture with points to explore. Choosing one moves the picture in on it, like a camera, and tells its story below. */
function ImageHotspots({
  src,
  alt,
  spots,
  value,
  defaultValue = null,
  onValueChange,
  zoom = 1.8,
  hint = "Choose a point to look closer.",
  pictureClassName,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  src: string
  /** Says what is in the picture. */
  alt: string
  spots: Hotspot[]
  /** The open point, counted from 0, or null. Use it with onValueChange. */
  value?: number | null
  defaultValue?: number | null
  onValueChange?: (value: number | null) => void
  /** How close the picture comes. 1 keeps it still. */
  zoom?: number
  /** Shown below the picture while no point is open. */
  hint?: React.ReactNode
  /** Classes for the picture, for example another aspect ratio. */
  pictureClassName?: string
}) {
  const calm = useReducedMotion()
  const [own, setOwn] = React.useState(defaultValue)
  const [visited, setVisited] = React.useState<number[]>(defaultValue === null ? [] : [defaultValue])
  const open = value === undefined ? own : value
  const spot = open === null ? null : spots[open]
  const z = spot ? zoom : 1
  const edge = ((z - 1) / 2) * 100
  const transition = calm ? { duration: 0 } : MOVE

  const choose = (next: number | null) => {
    setOwn(next)
    if (next !== null && !visited.includes(next)) setVisited([...visited, next])
    onValueChange?.(next)
  }
  const turn = (by: number) => choose(((open ?? (by > 0 ? -1 : 0)) + by + spots.length) % spots.length)

  return (
    <div
      data-slot="image-hotspots"
      className={cn("w-full min-w-0 overflow-hidden rounded-xl bg-card text-card-foreground shadow-raised ring-1 ring-foreground/10", className)}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open !== null) choose(null)
      }}
      {...props}
    >
      <div className={cn("relative aspect-3/2 overflow-hidden bg-muted", pictureClassName)}>
        <motion.div
          initial={false}
          animate={{
            scale: z,
            x: `${spot ? clamp((50 - spot.x) * z, -edge, edge) : 0}%`,
            y: `${spot ? clamp((50 - spot.y) * z, -edge, edge) : 0}%`,
          }}
          transition={transition}
          className="absolute inset-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} draggable={false} className="size-full object-cover" />
          {spots.map((entry, at) => {
            const active = at === open
            return (
              <motion.button
                key={entry.title}
                type="button"
                aria-label={entry.title}
                aria-pressed={active}
                onClick={() => choose(active ? null : at)}
                initial={false}
                animate={{ scale: 1 / z }}
                transition={transition}
                className="group/spot absolute -mt-5 -ml-5 grid size-10 place-items-center outline-none"
                style={{ left: `${entry.x}%`, top: `${entry.y}%` }}
              >
                {!visited.includes(at) ? (
                  <span aria-hidden className="absolute size-6 rounded-full bg-background/70 animation-duration-[2.8s] motion-safe:animate-ping" style={{ animationDelay: `${at * 0.35}s` }} />
                ) : null}
                <span className="relative grid size-6 place-items-center rounded-full bg-background text-xs font-semibold text-foreground tabular-nums shadow-floating ring-1 ring-foreground/20 transition-[scale,background-color,color] duration-200 group-hover/spot:scale-115 group-focus-visible/spot:ring-3 group-focus-visible/spot:ring-ring group-aria-pressed/spot:scale-125 group-aria-pressed/spot:bg-brand group-aria-pressed/spot:text-brand-foreground">
                  {at + 1}
                </span>
              </motion.button>
            )
          })}
        </motion.div>
      </div>
      <div className="flex min-h-23 items-start gap-3 border-t p-3">
        <div aria-live="polite" className="relative min-w-0 flex-1">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={open ?? "hint"}
              initial={calm ? false : { opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={calm ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, x: -12 }}
              transition={{ duration: 0.18 }}
              className="w-full"
            >
              {spot ? (
                <>
                  <p className="flex items-baseline gap-3 text-sm leading-6 font-medium">
                    <span className="min-w-0">{spot.title}</span>
                    {spot.detail ? <span className="ml-auto shrink-0 tabular-nums">{spot.detail}</span> : null}
                  </p>
                  {spot.text ? <p className="text-sm leading-5 text-pretty text-muted-foreground">{spot.text}</p> : null}
                </>
              ) : (
                <p className="text-sm leading-6 text-muted-foreground">{hint}</p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex shrink-0 gap-1">
          {spot ? (
            <Button variant="ghost" size="icon" aria-label="Show the whole picture" onClick={() => choose(null)}>
              <XIcon />
            </Button>
          ) : null}
          <Button variant="outline" size="icon" aria-label="Previous point" onClick={() => turn(-1)}>
            <ChevronLeftIcon />
          </Button>
          <Button variant="outline" size="icon" aria-label="Next point" onClick={() => turn(1)}>
            <ChevronRightIcon />
          </Button>
        </div>
      </div>
    </div>
  )
}

export { ImageHotspots, type Hotspot }
