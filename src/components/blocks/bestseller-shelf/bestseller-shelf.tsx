"use client"

import * as React from "react"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"
import { motion } from "motion/react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { lists } from "./data"
import { ShelfItem } from "./shelf-item"

/** Knows whether there is more shelf to the left and to the right, and moves it one screen at a time. */
function useShelf() {
  const ref = React.useRef<HTMLUListElement>(null)
  const [more, setMore] = React.useState({ left: false, right: true })
  const measure = () => {
    const node = ref.current
    if (node) setMore({ left: node.scrollLeft > 4, right: node.scrollLeft + node.clientWidth < node.scrollWidth - 4 })
  }
  const move = (step: number) => ref.current?.scrollBy({ left: step * ref.current.clientWidth * 0.8, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
  return { ref, more, measure, move }
}

export function BestsellerShelf() {
  const [open, setOpen] = React.useState(lists[0].id)
  const [amounts, setAmounts] = React.useState<Record<string, number>>({})
  const { ref, more, measure, move } = useShelf()
  const calm = useReducedMotion()

  function change(name: string, amount: number) {
    // Tells the header how many things went in or out. Connect your own cart here.
    window.dispatchEvent(new CustomEvent("cart:add", { detail: amount - (amounts[name] ?? 0) }))
    setAmounts({ ...amounts, [name]: amount })
  }

  return (
    <section className="mx-auto w-full max-w-7xl bg-background px-4 py-8 text-foreground sm:px-6 lg:px-8 lg:py-10">
      <Tabs value={open} onValueChange={(value) => setOpen(value as string)} className="gap-0">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-b">
          <h2 className="w-full pb-1 font-heading text-2xl font-semibold tracking-tight sm:text-3xl lg:w-auto lg:pb-3">What everyone buys this week</h2>
          <div className="flex min-w-0 flex-1 items-center justify-between gap-4 lg:flex-none">
            <div className="relative min-w-0 overflow-x-auto overflow-y-clip [overflow-clip-margin:2px] [scrollbar-width:none]">
              <TabsList variant="line" aria-label="Departments" className="h-11! gap-3">
                {lists.map((list) => (
                  <TabsTrigger key={list.id} value={list.id}>
                    {list.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
            <div className="flex shrink-0 gap-1 max-sm:hidden">
              <Button variant="outline" size="icon" aria-label="Back along the shelf" disabled={!more.left} onClick={() => move(-1)}>
                <ArrowLeftIcon />
              </Button>
              <Button variant="outline" size="icon" aria-label="Further along the shelf" disabled={!more.right} onClick={() => move(1)}>
                <ArrowRightIcon />
              </Button>
            </div>
          </div>
        </div>
        {lists.map((list) => (
          <TabsContent key={list.id} value={list.id}>
            <ul ref={ref} onScroll={measure} className="relative -mx-4 flex snap-x snap-proximity scroll-px-4 gap-4 overflow-x-auto px-4 pt-6 pb-2 [scrollbar-width:thin] sm:-mx-1 sm:scroll-px-1 sm:px-1">
              {list.items.map((item, at) => (
                <motion.li
                  key={item.name}
                  initial={calm ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", duration: 0.5, bounce: 0.12, delay: Math.min(at, 6) * 0.04 }}
                  className="w-44 shrink-0 snap-start sm:w-54"
                >
                  <ShelfItem item={item} place={at + 1} amount={amounts[item.name] ?? 0} onAmount={(amount) => change(item.name, amount)} />
                </motion.li>
              ))}
            </ul>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  )
}
