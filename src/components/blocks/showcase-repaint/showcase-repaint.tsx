"use client"

import * as React from "react"
import { motion } from "motion/react"
import { CheckIcon } from "lucide-react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { FitText } from "@/components/ui/fit-text"
import { NumberTicker } from "@/components/ui/number-ticker"
import { glazes, price } from "./data"
import { Mug } from "./mug"

interface Coat {
  key: number
  glaze: number
  /** Where the colour starts to spread, in percent of the section. */
  from: string
}

export function ShowcaseRepaint() {
  const calm = useReducedMotion()
  const stage = React.useRef<HTMLDivElement>(null)
  const [coats, setCoats] = React.useState<Coat[]>([{ key: 0, glaze: 0, from: "50% 100%" }])
  const [bag, setBag] = React.useState(0)
  const now = coats[coats.length - 1].glaze

  function paint(glaze: number, target: HTMLElement) {
    if (glaze === now) return
    const room = stage.current!.getBoundingClientRect()
    const tile = target.getBoundingClientRect()
    const from = `${((tile.x + tile.width / 2 - room.x) / room.width) * 100}% ${((tile.y + tile.height / 2 - room.y) / room.height) * 100}%`
    setCoats((all) => {
      const next = { key: all[all.length - 1].key + 1, glaze, from }
      return calm ? [next] : [...all.slice(-2), next]
    })
  }

  return (
    <section className="dark relative isolate w-full bg-background text-foreground">
      <div ref={stage} className="grid overflow-hidden">
        {coats.map((coat, layer) => {
          const glaze = glazes[coat.glaze]
          const top = layer === coats.length - 1
          return (
            <motion.div
              key={coat.key}
              aria-hidden={!top}
              inert={!top}
              className={cn("relative [grid-area:1/1] text-background", glaze.surface)}
              initial={coat.key === 0 ? false : { clipPath: `circle(0% at ${coat.from})` }}
              animate={{ clipPath: `circle(150% at ${coat.from})` }}
              transition={{ duration: 0.85, ease: [0.6, 0, 0.2, 1] }}
              onAnimationComplete={() => setCoats((all) => all.filter((other) => other.key >= coat.key))}
            >
              <Poster glaze={coat.glaze} id={String(coat.key)} still={calm || coat.key === 0} />
            </motion.div>
          )
        })}
      </div>

      <div className="mx-auto flex max-w-360 flex-wrap items-center gap-x-8 gap-y-4 px-4 py-4 sm:px-6 lg:px-8">
        <fieldset className="flex gap-1.5 max-sm:w-full">
          <legend className="sr-only">Glaze</legend>
          {glazes.map((glaze, index) => (
            <label key={glaze.id} className="relative cursor-pointer max-sm:flex-1">
              <input type="radio" name="showcase-repaint-glaze" className="peer absolute inset-0 cursor-pointer opacity-0" aria-label={glaze.name.toLowerCase()} checked={index === now} onChange={(event) => paint(index, event.currentTarget)} />
              <span className={cn("flex h-12 items-center justify-center ring-offset-2 ring-offset-background transition-transform duration-200 peer-checked:ring-2 peer-checked:ring-foreground peer-focus-visible:ring-3 peer-focus-visible:ring-ring hover:-translate-y-0.5 sm:w-14 motion-reduce:transition-none", glaze.surface)}>
                {index === now ? <CheckIcon className="size-4 text-background" aria-hidden /> : null}
              </span>
            </label>
          ))}
        </fieldset>
        <p className="text-sm text-muted-foreground max-lg:hidden">Dishwasher and oven safe. Sent in straw, not foam.</p>
        <div className="flex items-center gap-4 max-sm:w-full sm:ml-auto">
          <p className="text-sm tabular-nums max-sm:flex-1" aria-live="polite">
            {bag > 0 ? (
              <>
                <span className="text-muted-foreground">In your bag </span>
                <NumberTicker value={bag * price} format={{ style: "currency", currency: "EUR", maximumFractionDigits: 0 }} className="font-medium" />
              </>
            ) : (
              <span className="text-muted-foreground">Free delivery from €50</span>
            )}
          </p>
          <Button size="lg" onClick={() => setBag((count) => count + 1)}>
            Add this one, €28
          </Button>
        </div>
      </div>
    </section>
  )
}

function Poster({ glaze: index, id, still }: { glaze: number; id: string; still: boolean }) {
  const glaze = glazes[index]
  return (
    <div className="relative mx-auto grid max-w-360 grid-cols-[1fr_auto] gap-x-6 px-4 pt-6 pb-8 sm:px-6 sm:pt-8 lg:px-8 lg:pb-10">
      <h2 className="text-sm font-medium sm:text-base">The Skarn mug in six glazes</h2>
      <p className="text-sm font-medium tabular-nums sm:text-base">
        {index + 1} of {glazes.length}
      </p>
      <FitText className="col-span-2 mt-5 h-[26vw] max-h-104 min-h-28 sm:h-[29vw]">{glaze.name}</FitText>
      <motion.div
        className="col-span-2 -mt-[9vw] w-[78%] justify-self-center sm:-mt-[14vw] sm:w-[44%] sm:translate-x-[12%] lg:-mt-[min(16vw,15rem)] lg:w-[38%]"
        initial={still ? false : { y: 60, rotate: -5 }}
        animate={{ y: 0, rotate: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.15 }}
      >
        <Mug id={id} fill={glaze.fill} className="w-full" />
      </motion.div>
      <div className="col-span-2 mt-6 flex flex-col gap-4 sm:absolute sm:bottom-8 sm:left-6 sm:mt-0 sm:w-[28%] lg:bottom-10 lg:left-8 lg:w-72">
        <p className="text-base leading-snug font-medium text-pretty lg:text-lg">{glaze.note}</p>
        <dl className="flex gap-8 border-t border-current pt-3 text-sm">
          <div>
            <dt>Fired at</dt>
            <dd className="font-semibold tabular-nums">{glaze.heat}</dd>
          </div>
          <div>
            <dt>Holds</dt>
            <dd className="font-semibold tabular-nums">330 ml</dd>
          </div>
        </dl>
      </div>
    </div>
  )
}
