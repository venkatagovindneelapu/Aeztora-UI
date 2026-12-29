"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { DoorOpenIcon, MailIcon, PhoneIcon } from "lucide-react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { facePhoto } from "@/lib/sample-photos"
import { Button } from "@/components/ui/button"

import { bells, type Bell } from "./data"
import { DoorPanel } from "./panel"

/** The contact page of a house with several teams: ring, and somebody answers. */
export function ContactBellPanel() {
  const [rung, setRung] = React.useState<Bell>(bells[2])
  const [ringing, setRinging] = React.useState(false)
  const [open, setOpen] = React.useState(false)
  const calm = useReducedMotion()
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  React.useEffect(() => () => clearTimeout(timer.current), [])

  const ring = (bell: Bell) => {
    clearTimeout(timer.current)
    setRung(bell)
    setOpen(false)
    setRinging(true)
    timer.current = setTimeout(() => setRinging(false), 750)
  }

  return (
    <section aria-labelledby="contact-bell-title" className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,27rem)_minmax(0,1fr)] xl:gap-x-24">
        <DoorPanel rung={rung} ringing={ringing} onRing={ring} />

        <div className="flex min-w-0 flex-col lg:py-4">
          <h2 id="contact-bell-title" className="text-sm text-muted-foreground">
            Orrery House, 27 Mercer Lane. Ring the floor you need.
          </h2>
          <div aria-live="polite" className="mt-8 min-h-64 flex-1 sm:min-h-72 lg:mt-14">
            <AnimatePresence mode="wait" initial={false}>
              {ringing ? (
                <motion.p key="ring" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} className="font-heading text-4xl leading-[1.05] font-semibold tracking-tight text-muted-foreground sm:text-6xl">
                  Ringing floor {rung.floor}
                </motion.p>
              ) : (
                <motion.blockquote key={rung.id} initial="off" animate="on" transition={{ staggerChildren: calm ? 0 : 0.45 }}>
                  {rung.says.map((line, index) => (
                    <motion.p
                      key={line}
                      variants={{ off: { opacity: 0, y: calm ? 0 : 14 }, on: { opacity: 1, y: 0 } }}
                      transition={{ duration: calm ? 0 : 0.35, ease: "easeOut" }}
                      className={index === 0 ? "font-heading text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl xl:text-7xl" : "mt-5 max-w-2xl font-heading text-2xl leading-tight font-medium tracking-tight text-balance text-muted-foreground sm:text-4xl"}
                    >
                      {line}
                    </motion.p>
                  ))}
                </motion.blockquote>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-10 grid gap-x-10 gap-y-6 border-t pt-6 sm:grid-cols-[auto_minmax(0,1fr)]">
            {/* Sample photo. Put your own in its place. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={facePhoto(rung.who)} alt="" className="size-32 object-cover" />
            <div className="min-w-0">
              <h3 className="text-lg font-semibold">{rung.who}</h3>
              <p className="text-sm text-muted-foreground">{rung.role}. {rung.hours}.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {rung.home ? (
                  <Button size="lg" className="h-11 px-4" aria-pressed={open} onClick={() => setOpen((now) => !now)}>
                    <DoorOpenIcon data-icon="inline-start" />
                    {open ? "Close the door" : "Open the door"}
                  </Button>
                ) : null}
                <Button size="lg" variant="outline" className="h-11 px-4 tabular-nums" nativeButton={false} render={<a href={`tel:${rung.phone.replaceAll(" ", "")}`} />}>
                  <PhoneIcon data-icon="inline-start" />
                  {rung.phone}
                </Button>
                <Button size="lg" variant="outline" className="h-11 px-4" nativeButton={false} render={<a href={`mailto:${rung.email}`} />}>
                  <MailIcon data-icon="inline-start" />
                  {rung.email}
                </Button>
              </div>
              <p role="status" className="mt-4 min-h-6 text-sm font-medium">
                {open ? `It is open. ${rung.way}.` : null}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
