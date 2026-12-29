"use client"

import { motion, useReducedMotion } from "motion/react"

import { Button } from "@/components/ui/button"
import { Tray, TraySheet } from "@/components/ui/tray"

import { categories } from "./cookies"

const total = categories.reduce((sum, category) => sum + category.cookies.length, 0)
const needed = categories[0].cookies.length

/** Saying no is as easy as saying yes: both buttons have the same size and the same look. */
export function CookieBanner({
  onAccept,
  onDecline,
  onChoose,
}: {
  onAccept: () => void
  onDecline: () => void
  onChoose: () => void
}) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      role="region"
      aria-label="Cookies"
      exit={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="fixed inset-x-3 bottom-3 z-30 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[27rem]"
    >
      <Tray className="shadow-overlay ring-foreground/10">
        <TraySheet className="p-4">
          <div className="flex items-start gap-4">
            <Biscuit className="size-11 shrink-0" />
            <div>
              <h2 className="font-medium">We would like to set {total} cookies</h2>
              <p className="mt-1 text-pretty text-muted-foreground">
                {needed} keep the site working. The rest count visits, play our films and remember what you looked at.
                Nothing is set until you choose.
              </p>
            </div>
          </div>
        </TraySheet>
        <div className="grid grid-cols-2 gap-1.5 p-1.5 sm:grid-cols-[1fr_1fr_auto]">
          <Button variant="outline" onClick={onAccept}>
            Accept all
          </Button>
          <Button variant="outline" onClick={onDecline}>
            Decline all
          </Button>
          <Button variant="ghost" onClick={onChoose} className="max-sm:col-span-2 hover:bg-foreground/5">
            Choose
          </Button>
        </div>
      </Tray>
    </motion.div>
  )
}

function Biscuit({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 44 44" className={className}>
      <path
        d="M41.6 19.4a20 20 0 1 1-17-17 6 6 0 0 0 5 8.6 6 6 0 0 0 7 7.6 6 6 0 0 0 5 .8Z"
        fill="var(--foreground)"
      />
      <g fill="var(--card)">
        <circle cx="15" cy="15" r="2.6" />
        <circle cx="12" cy="26" r="2" />
        <circle cx="23" cy="22" r="2.2" />
        <circle cx="21" cy="33" r="2.6" />
        <circle cx="32" cy="28" r="2.2" />
      </g>
      <circle cx="38" cy="7" r="1.6" fill="var(--foreground)" />
      <circle cx="33.4" cy="4" r="1" fill="var(--foreground)" />
    </svg>
  )
}
