"use client"

import * as React from "react"
import { AnimatePresence, animate, motion, useInView, useIsPresent, useMotionValue, useMotionValueEvent, useTransform, type MotionValue } from "motion/react"
import { PauseIcon, PlayIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

type KenBurnsView = {
  /** The point in the middle, in percent from the left and the top. */
  x: number
  y: number
  /** 1 shows the whole photo. */
  zoom: number
}

type KenBurnsSlide = {
  src: string
  /** Says what is in the picture. */
  alt: string
  /** What the camera sees first. */
  from?: KenBurnsView
  /** Where it ends. Point it at what matters. */
  to?: KenBurnsView
  /** Words or buttons for this photo. They stay still. */
  content?: React.ReactNode
}

const FADE = 1.2
const WIDE = { x: 50, y: 50, zoom: 1.04 }
const CLOSE = [
  { x: 62, y: 42, zoom: 1.24 },
  { x: 38, y: 58, zoom: 1.24 },
]
const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value))

/** Turns a view into a transform that never shows the edge of the photo. */
function toTransform({ x, y, zoom }: KenBurnsView) {
  const edge = (zoom - 1) * 50
  return { x: clamp((50 - x) * zoom, -edge, edge), y: clamp((50 - y) * zoom, -edge, edge), zoom }
}

/** Photos that drift slowly, one fading into the next. */
function KenBurns({
  slides,
  seconds = 7,
  marks = true,
  onSlideChange,
  className,
  children,
  ...props
}: React.ComponentProps<"section"> & {
  slides: KenBurnsSlide[]
  /** Time for each photo. */
  seconds?: number
  /** Shows one mark per photo and a pause button. */
  marks?: boolean
  onSlideChange?: (index: number) => void
}) {
  const calm = useReducedMotion()
  const root = React.useRef<HTMLElement>(null)
  const inView = useInView(root)
  const progress = useMotionValue(0)
  const [index, setIndex] = React.useState(0)
  const [stopped, setStopped] = React.useState(false)
  const [resting, setResting] = React.useState(false)
  const running = !stopped && !resting && !calm && inView && slides.length > 0

  const upcoming = slides[(index + 1) % slides.length]?.src

  // The next photo is ready before its turn, so a slow line never shows an empty frame.
  React.useEffect(() => {
    if (upcoming) new Image().src = upcoming
  }, [upcoming])

  const show = (next: number) => {
    progress.set(0)
    setIndex(next)
    onSlideChange?.(next)
  }

  return (
    <section
      ref={root}
      data-slot="ken-burns"
      aria-roledescription="slideshow"
      className={cn("dark relative isolate aspect-video w-full min-w-0 overflow-hidden rounded-xl bg-background text-foreground ring-1 ring-foreground/10", className)}
      onPointerEnter={(event) => event.pointerType === "mouse" && setResting(true)}
      onPointerLeave={() => setResting(false)}
      {...props}
    >
      <AnimatePresence initial={false}>
        <Slide key={index} slide={slides[index]} index={index} seconds={seconds} running={running} calm={calm} progress={progress} onDone={() => show((index + 1) % slides.length)} />
      </AnimatePresence>
      {slides[index]?.content ? (
        <div key={index} data-slot="ken-burns-content" className="absolute inset-0 z-10 fill-mode-both delay-300 duration-500 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2">
          {slides[index].content}
        </div>
      ) : null}
      {children}
      {marks ? (
        <div data-slot="ken-burns-marks" className="absolute right-3 bottom-3 z-20 flex items-center gap-1 rounded-md bg-background pr-2.5 pl-1">
          <button
            type="button"
            aria-label={stopped || calm ? "Play" : "Pause"}
            disabled={calm}
            onClick={() => setStopped(!stopped)}
            className="grid size-8 place-items-center text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring disabled:hidden [&_svg]:size-3.5 [&_svg]:fill-current"
          >
            {stopped ? <PlayIcon /> : <PauseIcon />}
          </button>
          {slides.map((slide, at) => (
            <button key={slide.src} type="button" aria-label={`Photo ${at + 1}, ${slide.alt}`} aria-current={at === index} onClick={() => show(at)} className="group/mark flex h-8 w-6 items-center outline-none focus-visible:ring-3 focus-visible:ring-ring">
              <span className="h-0.5 w-full overflow-hidden bg-foreground/30 transition-colors group-hover/mark:bg-foreground/50">
                {at === index ? <motion.span className="block h-full origin-left bg-foreground" style={{ scaleX: calm ? 1 : progress }} /> : null}
              </span>
            </button>
          ))}
        </div>
      ) : null}
    </section>
  )
}

/** It keeps its own clock, so a photo goes on drifting while it fades out. */
function Slide({
  slide,
  index,
  seconds,
  running,
  calm,
  progress,
  onDone,
}: {
  slide: KenBurnsSlide
  index: number
  seconds: number
  running: boolean
  calm: boolean
  progress: MotionValue<number>
  onDone: () => void
}) {
  const present = useIsPresent()
  const time = useMotionValue(0)
  const done = React.useRef(false)
  const inward = index % 2 === 0
  const from = toTransform(slide.from ?? (inward ? WIDE : CLOSE[1]))
  const to = toTransform(slide.to ?? (inward ? CLOSE[0] : WIDE))
  const end = seconds + FADE
  const at = (a: number, b: number) => (now: number) => a + (b - a) * (calm ? 1 : now / end)
  const scale = useTransform(time, at(from.zoom, to.zoom))
  const x = useTransform(time, (now) => `${at(from.x, to.x)(now)}%`)
  const y = useTransform(time, (now) => `${at(from.y, to.y)(now)}%`)

  React.useEffect(() => {
    if (!running) return
    const run = animate(time, end, { duration: end - time.get(), ease: "linear" })
    return () => run.stop()
  }, [running, time, end])

  useMotionValueEvent(time, "change", (now) => {
    if (done.current) return
    progress.set(Math.min(1, now / seconds))
    if (now < seconds) return
    done.current = true
    onDone()
  })

  return (
    <motion.div
      // The new photo fades in on top. The old one stays whole below it, so the picture never gets darker in between.
      className={cn("absolute inset-0", present && "z-1")}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0, delay: calm ? 0.2 : FADE } }}
      transition={{ duration: calm ? 0.2 : FADE, ease: "easeInOut" }}
    >
      {/* The photo is scaled from its middle, so x and y are shares of the frame. */}
      <motion.img src={slide.src} alt={slide.alt} draggable={false} style={{ scale, x, y }} className="size-full object-cover will-change-transform" />
    </motion.div>
  )
}

export { KenBurns, type KenBurnsSlide, type KenBurnsView }
