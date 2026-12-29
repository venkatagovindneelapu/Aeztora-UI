"use client"

import * as React from "react"
import { motion, useScroll, useTransform, type MotionValue } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { toWords, type Part, type Word } from "./data"

function LitWord({ word, from, to, progress }: { word: Word; from: number; to: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [from, to], [0.28, 1])
  const mark = useTransform(progress, [from, to], [0, 1])
  return (
    <span className="relative inline-block">
      {word.marked ? <motion.span aria-hidden style={{ scaleX: mark }} className={cn("absolute inset-y-[0.05em] left-0 origin-left bg-brand/30", word.runs ? "-right-[0.23em]" : "right-0")} /> : null}
      <motion.span style={{ opacity }} className="relative">
        {word.text}
      </motion.span>
    </span>
  )
}

/** One part of the quote with its photo in the margin. The words follow the scroll. */
export function PartRow({ part }: { part: Part }) {
  const row = React.useRef<HTMLDivElement>(null)
  const calm = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: row, offset: ["start 0.85", "end 0.55"] })
  const lift = useTransform(scrollYProgress, [0, 1], [28, -12])
  const words = React.useMemo(() => toWords(part.text), [part.text])
  const left = part.side === "left"

  return (
    <div ref={row} className="grid items-center gap-x-10 gap-y-8 lg:grid-cols-[13rem_minmax(0,1fr)_13rem]">
      <p className="font-heading text-[1.9rem]/[1.22] font-semibold tracking-[-0.03em] text-pretty sm:text-[2.9rem]/[1.16] lg:col-start-2 lg:row-start-1 lg:text-[3.1rem]/[1.16]">
        {words.map((word, at) => (
          <React.Fragment key={at}>
            {calm ? (
              <span className={cn(word.marked && "bg-brand/30")}>
                {word.text}
                {word.runs ? " " : ""}
              </span>
            ) : (
              <LitWord word={word} from={(at / words.length) * 0.92} to={(at / words.length) * 0.92 + 0.08} progress={scrollYProgress} />
            )}
            {word.space && !(calm && word.runs) ? " " : ""}
          </React.Fragment>
        ))}
      </p>
      <motion.figure style={calm ? undefined : { y: lift }} className={cn("w-44 lg:row-start-1 lg:w-full", left ? "lg:col-start-1" : "max-lg:ml-auto lg:col-start-3")}>
        <img src={part.photo} alt={part.alt} className={cn("w-full object-cover ring-1 ring-foreground/10", part.shape)} />
        <figcaption className="mt-2 text-xs text-muted-foreground">{part.caption}</figcaption>
      </motion.figure>
    </div>
  )
}
