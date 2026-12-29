"use client"

import { AnimatePresence, motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Switch } from "@/components/ui/switch"

import type { Setting } from "./data"

function Marked({ text, query }: { text: string; query: string }) {
  const at = text.toLowerCase().indexOf(query.trim().toLowerCase())
  if (at < 0) return text
  const end = at + query.trim().length
  return (
    <>
      {text.slice(0, at)}
      <mark className="bg-brand/25 text-foreground">{text.slice(at, end)}</mark>
      {text.slice(end)}
    </>
  )
}

/** The settings that were found, each with its control in place. */
export function Results({
  found,
  query,
  onChange,
}: {
  found: Setting[]
  query: string
  onChange: (id: string, value: boolean | string) => void
}) {
  const still = useReducedMotion()
  return (
    <ul>
      <AnimatePresence initial={false} mode="popLayout">
        {found.map((setting) => {
          const direct = setting.name.toLowerCase().includes(query.trim().toLowerCase())
          const word = setting.also.split(" ").find((item) => item.startsWith(query.trim().toLowerCase()))
          return (
            <motion.li
              key={setting.id}
              layout={still ? false : "position"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: still ? 0 : 0.18 }}
              className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b py-5"
            >
              <div className="min-w-0">
                <p id={`settings-search-${setting.id}`} className="font-heading text-xl font-medium tracking-tight sm:text-2xl">
                  <Marked text={setting.name} query={query} />
                </p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {setting.section}. {setting.note}
                  {!direct && word && (
                    <>
                      {" "}
                      Also called <Marked text={word} query={query} />.
                    </>
                  )}
                </p>
              </div>
              {setting.choices ? (
                <SegmentedControl
                  aria-labelledby={`settings-search-${setting.id}`}
                  value={setting.value as string}
                  onValueChange={(value) => onChange(setting.id, value as string)}
                >
                  {setting.choices.map((choice) => (
                    <SegmentedControlItem key={choice} value={choice}>
                      {choice}
                    </SegmentedControlItem>
                  ))}
                </SegmentedControl>
              ) : (
                <Switch
                  size="lg"
                  aria-labelledby={`settings-search-${setting.id}`}
                  checked={setting.value as boolean}
                  onCheckedChange={(value) => onChange(setting.id, value)}
                />
              )}
            </motion.li>
          )
        })}
      </AnimatePresence>
    </ul>
  )
}
