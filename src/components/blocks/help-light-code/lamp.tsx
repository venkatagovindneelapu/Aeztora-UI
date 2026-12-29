"use client"

import { motion } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"
import { words, type Light } from "./data"

/** One second bright, one second dim, like the real thing. */
const blink = { duration: 2, times: [0, 0.48, 0.52, 1], repeat: Infinity }

/** One large lamp on the front of the boiler. A press moves it to the next state. */
export function Lamp({ name, light, lit, halo, moving, wrong, onPress }: { name: string; light: Light; lit: string; halo: string; moving: boolean; wrong: boolean; onPress: () => void }) {
  const calm = useReducedMotion()
  const blinks = light === "blink" && moving && !calm

  return (
    <button
      type="button"
      onClick={onPress}
      aria-label={`${name} lamp: ${words[light]}. Press to change`}
      className="group/lamp flex min-w-0 flex-col items-center gap-3 border-l px-1 py-7 outline-none first:border-l-0 hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset sm:gap-4 sm:py-10"
    >
      <span className="relative grid size-14 place-items-center rounded-full bg-muted shadow-control ring-1 ring-foreground/10 transition-transform group-active/lamp:scale-95 sm:size-24 lg:size-28">
        {light === "off" ? (
          <span className="size-1/2 rounded-full ring-1 ring-foreground/20" />
        ) : (
          <motion.span
            key={`${light}-${blinks}`}
            className={cn("absolute inset-0 grid place-items-center rounded-full", halo)}
            animate={blinks ? { opacity: [1, 1, 0.12, 0.12] } : { opacity: 1 }}
            transition={blinks ? blink : { duration: 0.15 }}
          >
            <span className={cn("size-1/2 rounded-full", lit)} />
          </motion.span>
        )}
        {/* Three ticks around the lamp, so blinking is also clear when nothing moves. */}
        {light === "blink" ? (
          <svg viewBox="0 0 100 100" className="absolute -inset-3 size-[calc(100%+1.5rem)] stroke-foreground/50" strokeWidth="1.5" aria-hidden>
            {[-35, 0, 35].map((turn) => (
              <line key={turn} x1="50" x2="50" y1="1" y2="7" transform={`rotate(${turn} 50 50)`} />
            ))}
          </svg>
        ) : null}
      </span>
      <span className="text-center">
        <span className="block text-sm font-medium sm:text-base">{name}</span>
        <span className={cn("block text-xs sm:text-sm", wrong ? "text-warning" : "text-muted-foreground")}>{words[light]}</span>
      </span>
    </button>
  )
}

/** Four small dots, for the list of all codes. */
export function Dots({ lights, tones }: { lights: Light[]; tones: string[] }) {
  return (
    <span className="flex shrink-0 gap-1.5" aria-hidden>
      {lights.map((light, index) => (
        <span key={index} className={cn("grid size-3 place-items-center rounded-full", light === "off" ? "ring-1 ring-foreground/25 ring-inset" : light === "on" ? tones[index] : "ring-1 ring-foreground/50 ring-inset")}>
          {light === "blink" ? <span className={cn("size-1.5 rounded-full", tones[index])} /> : null}
        </span>
      ))}
    </span>
  )
}
