"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { DoorClosedIcon } from "lucide-react"

import { facePhoto } from "@/lib/sample-photos"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import { BellPanel } from "./bell-panel"
import { bells } from "./data"

export function LogosDoorBells() {
  const [picked, setPicked] = React.useState("tock")
  const [ringing, setRinging] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const calm = useReducedMotion()
  const bell = bells.find((item) => item.id === picked) ?? bells[0]

  React.useEffect(() => () => clearTimeout(timer.current), [])

  const ring = (id: string) => {
    clearTimeout(timer.current)
    setPicked(id)
    setRinging(true)
    timer.current = setTimeout(() => setRinging(false), 1100)
  }

  return (
    <section aria-labelledby="door-bells-title" className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-12 lg:grid-cols-[24rem_minmax(0,1fr)] xl:gap-x-24">
        <div className="max-lg:order-2 max-lg:mx-auto max-lg:w-full max-lg:max-w-md">
          <BellPanel bells={bells} ringing={ringing} picked={picked} onRing={ring} />
        </div>

        <div className="flex flex-col justify-between gap-12">
          <div>
            <h2 id="door-bells-title" className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              Ask the neighbours
            </h2>
            <p className="mt-4 max-w-md text-lg text-pretty text-muted-foreground">
              Eight small firms in one house keep their books with Kelder. Ring any of them.
            </p>
          </div>

          <div aria-live="polite" className="grid gap-6 border-t pt-8 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-8 lg:min-h-72">
            <div className="relative aspect-square w-40 overflow-hidden rounded-lg bg-muted ring-1 ring-foreground/15 sm:w-full">
              <AnimatePresence initial={false}>
                <motion.div
                  key={ringing ? "ring" : bell.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: calm ? 1 : 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: calm ? 0 : 0.3 }}
                >
                  {ringing ? (
                    <Ringing calm={calm} />
                  ) : "person" in bell ? (
                    // Sample photos. Put your own in their place.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={facePhoto(bell.person)} alt={`${bell.person} at the door camera`} className="size-full object-cover grayscale" />
                  ) : (
                    <span className="grid size-full place-items-center">
                      <DoorClosedIcon aria-hidden className="size-14 stroke-1 text-muted-foreground" />
                    </span>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
            {ringing ? (
              <p className="self-center text-2xl text-muted-foreground">Ringing {bell.plate}</p>
            ) : "person" in bell ? (
              <figure className="flex flex-col justify-between gap-6">
                <blockquote className="font-heading text-2xl leading-snug font-medium tracking-tight text-pretty sm:text-3xl">{bell.says}</blockquote>
                <figcaption className="text-sm">
                  <span className="font-medium">{bell.person}</span>
                  <span className="block text-muted-foreground">{bell.role}, {bell.trade.toLowerCase()}</span>
                </figcaption>
              </figure>
            ) : (
              <div className="flex flex-col justify-between gap-6">
                <p className="font-heading text-2xl leading-snug font-medium tracking-tight sm:text-3xl">Nobody in at {bell.plate}</p>
                <p className="max-w-sm text-muted-foreground">{bell.away}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Three rings going out from the middle of the door screen. */
function Ringing({ calm }: { calm: boolean }) {
  return (
    <span className="grid size-full place-items-center">
      {[0, 1, 2].map((ring) => (
        <motion.span
          key={ring}
          className="size-12 rounded-full border border-brand [grid-area:1/1]"
          initial={{ scale: calm ? ring + 1 : 0.6, opacity: calm ? 0.6 : 0 }}
          animate={calm ? undefined : { scale: 3, opacity: [0, 0.9, 0] }}
          transition={{ duration: 1.1, delay: ring * 0.28, ease: "easeOut" }}
        />
      ))}
      <span className="size-3 rounded-full bg-brand [grid-area:1/1]" />
    </span>
  )
}
