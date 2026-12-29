"use client"

import * as React from "react"
import { motion, useSpring, useTransform, type MotionValue } from "motion/react"

import { FitText } from "@/components/ui/fit-text"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { letters } from "./data"

const GAP = 0.012
const ROOM = 1 - GAP * (letters.length - 1)

/** The width each letter wants, given where the pointer is. A letter near it grows, the rest makes room. */
function share(at: number, pointer: number, force: number) {
  const want = (index: number) => 1 + force * 3.2 * Math.exp(-((((index + 0.5) / letters.length - pointer) / 0.14) ** 2))
  return (want(at) / letters.reduce((sum, _, index) => sum + want(index), 0)) * ROOM
}

function Letter({ index, pointer, force }: { index: number; pointer: MotionValue<number>; force: MotionValue<number> }) {
  const scaleX = useTransform(() => share(index, pointer.get(), force.get()))
  const x = useTransform(() => {
    let left = 0
    for (let at = 0; at < index; at++) left += share(at, pointer.get(), force.get()) + GAP
    return `${left * 100}%`
  })
  return (
    <motion.span className="absolute inset-0 origin-left" style={{ x, scaleX }}>
      <FitText className="h-full">{letters[index]}</FitText>
    </motion.span>
  )
}

export function ElasticName() {
  const still = useReducedMotion()
  const pointer = useSpring(0.5, { stiffness: 300, damping: 28 })
  const force = useSpring(0, { stiffness: 220, damping: 18 })

  return (
    <div
      aria-hidden
      onPointerMove={(event: React.PointerEvent<HTMLDivElement>) => {
        if (still) return
        const box = event.currentTarget.getBoundingClientRect()
        const at = (event.clientX - box.left) / box.width
        if (force.get() < 0.02) pointer.jump(at)
        pointer.set(at)
        force.set(1)
      }}
      onPointerLeave={() => force.set(0)}
      className="relative h-[34vw] max-h-[30rem] w-full"
    >
      {letters.map((letter, index) => (
        <Letter key={`${letter}${index}`} index={index} pointer={pointer} force={force} />
      ))}
    </div>
  )
}
