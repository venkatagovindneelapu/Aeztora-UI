"use client"

import * as React from "react"
import { motion } from "motion/react"
import { ArrowDownLeftIcon, CornerRightUpIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { samplePhoto } from "@/lib/sample-photos"

const spring = { type: "spring", duration: 0.65, bounce: 0.18 } as const

/** Two triangles in one square: the photo behind the page, and the page itself, turned over. */
export function Corner() {
  const calm = useReducedMotion()
  const [open, setOpen] = React.useState(false)
  const [near, setNear] = React.useState(false)
  const ear = React.useRef<HTMLButtonElement>(null)
  const inside = React.useRef<HTMLDivElement>(null)

  const turn = (next: boolean) => {
    setOpen(next)
    setNear(false)
    requestAnimationFrame(() => (next ? inside.current?.querySelector("a") : ear.current)?.focus({ preventScroll: true }))
  }

  return (
    <aside
      aria-label="Open studio day"
      onKeyDown={(event) => open && event.key === "Escape" && turn(false)}
      className="pointer-events-none fixed top-0 right-0 z-40 h-116 w-[min(29rem,100vw)] text-foreground"
    >
      <motion.div
        initial={false}
        animate={{ scale: open ? 1 : near ? 0.31 : 0.26 }}
        transition={calm ? { duration: 0 } : spring}
        className="absolute inset-0 origin-top-right"
      >
        <div className="absolute inset-0 overflow-hidden [clip-path:polygon(0_0,100%_0,100%_100%)]">
          {/* Sample photo. Put your own in its place. */}
          <img src={samplePhoto("workshop")} alt={open ? "Hands shaping a small pot on a potter's wheel" : ""} className="size-full object-cover" />
        </div>
        <div className="absolute inset-0 drop-shadow-xl">
          <div className="absolute inset-0 bg-foreground/30 [clip-path:polygon(0_0,100%_100%,0_100%)]" />
          <div className="absolute inset-0 bg-secondary [clip-path:polygon(0_2px,calc(100%-2px)_100%,0_100%)]" />
        </div>
      </motion.div>

      {open ? null : (
        <button
          ref={ear}
          type="button"
          aria-expanded={false}
          aria-label="Open studio day on Saturday 16 May. Unfold the corner"
          onPointerEnter={() => setNear(true)}
          onPointerLeave={() => setNear(false)}
          onClick={() => turn(true)}
          className="group pointer-events-auto absolute top-0 right-0 h-30 w-[calc(min(29rem,100vw)*0.26)] cursor-pointer outline-none"
        >
          <span aria-hidden className="absolute bottom-0.5 left-0.5 grid size-8 place-items-center group-focus-visible:ring-3 group-focus-visible:ring-ring">
            <ArrowDownLeftIcon className="size-4.5 transition-transform group-hover:-translate-x-0.5 group-hover:translate-y-0.5 motion-reduce:transition-none" />
          </span>
        </button>
      )}

      <motion.div
        ref={inside}
        inert={!open}
        initial={false}
        animate={{ opacity: open ? 1 : 0 }}
        transition={calm ? { duration: 0 } : { duration: open ? 0.25 : 0.08, delay: open ? 0.22 : 0 }}
        className={open ? "pointer-events-auto absolute inset-0 [clip-path:polygon(0_0,100%_100%,0_100%)]" : "absolute inset-0"}
      >
        <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6">
          <p className="max-w-[48%] text-sm">Sat 16 May, 10 to 5</p>
          <p className="mt-1.5 max-w-[62%] font-heading text-xl leading-6 font-semibold tracking-tight sm:text-3xl sm:leading-8">Come and get your hands dirty</p>
          <p className="mt-2 max-w-[74%] text-sm text-pretty text-muted-foreground">Twelve wheels, clay on the house. What you make is fired and yours in two weeks.</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            <Button nativeButton={false} render={<a href="#studio-day" />}>
              Keep a wheel for me
            </Button>
            <Button variant="ghost" onClick={() => turn(false)}>
              <CornerRightUpIcon />
              Fold back
            </Button>
          </div>
        </div>
      </motion.div>
    </aside>
  )
}
