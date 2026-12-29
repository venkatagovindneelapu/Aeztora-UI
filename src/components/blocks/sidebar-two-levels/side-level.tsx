"use client"

import { AnimatePresence, motion } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

type SideLevelProps = { department: string; way: number; items: { id: string; name: string; count: number }[]; open: string; onOpen: (id: string) => void }

/** Second level: the pages of one department. The whole list slides the way you went along the top. */
export function SideLevel({ department, way, items, open, onOpen }: SideLevelProps) {
  const calm = useReducedMotion()
  return (
    <nav aria-label="Pages" className="relative shrink-0 overflow-hidden border-b bg-sidebar text-sm max-md:h-12 md:w-60 md:border-r md:border-b-0">
      <AnimatePresence initial={false} custom={way}>
        <motion.ul
          key={department}
          custom={way}
          variants={{
            out: (from: number) => (calm ? { opacity: 0 } : { x: `${from * 60}%`, opacity: 0 }),
            here: { x: 0, opacity: 1 },
            gone: (from: number) => (calm ? { opacity: 0 } : { x: `${from * -60}%`, opacity: 0 }),
          }}
          initial="out"
          animate="here"
          exit="gone"
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="absolute inset-0 flex gap-1 overflow-x-auto p-2 [scrollbar-width:none] md:flex-col md:gap-0.5 md:p-3"
        >
          {items.map((item) => (
            <li key={item.id} className="shrink-0">
              <button
                type="button"
                aria-current={open === item.id ? "page" : undefined}
                onClick={() => onOpen(item.id)}
                className="flex h-8 w-full items-center gap-2.5 rounded-lg px-2.5 text-left font-medium whitespace-nowrap text-muted-foreground outline-none hover:bg-foreground/5 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset aria-[current]:bg-foreground/8 aria-[current]:text-foreground md:h-9"
              >
                <span className="flex-1">{item.name}</span>
                <span className="text-xs font-normal tabular-nums">{item.count}</span>
              </button>
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </nav>
  )
}
