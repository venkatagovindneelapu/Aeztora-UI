"use client"

import { AnimatePresence, motion } from "motion/react"

import { FitText } from "@/components/ui/fit-text"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

/** One score, stretched to fill its half of the board. A new number pushes the old one up. */
export function Digit({ value, ahead }: { value: number; ahead: boolean }) {
  const calm = useReducedMotion()
  return (
    <div className="relative mt-4 h-[34vw] max-h-104 overflow-hidden sm:mt-6 sm:h-[29vw]">
      <AnimatePresence initial={false}>
        <motion.div
          key={value}
          className={cn("absolute inset-0 transition-colors duration-300", !ahead && "text-foreground/30")}
          initial={calm ? { opacity: 0 } : { y: "105%" }}
          animate={calm ? { opacity: 1 } : { y: 0 }}
          exit={calm ? { opacity: 0 } : { y: "-105%" }}
          transition={{ duration: calm ? 0 : 0.45, ease: [0.3, 0, 0.1, 1] }}
        >
          <FitText className="mt-[1.5vw] h-[calc(100%-3vw)] font-semibold">{`${value}`}</FitText>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
