"use client"

import { HammerIcon, PlusIcon, ShoppingBasketIcon, SproutIcon, UsersRoundIcon } from "lucide-react"
import { motion } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

const places = [
  { id: "beds", name: "Beds", icon: SproutIcon },
  { id: "jobs", name: "Jobs", icon: HammerIcon },
  { id: "basket", name: "Basket", icon: ShoppingBasketIcon },
  { id: "people", name: "People", icon: UsersRoundIcon },
]

type OneNavProps = { page: string; counts: Record<string, number>; onPage: (page: string) => void; onAdd: () => void }

/**
 * One list for every screen. On a phone it is a bar under the thumb, on a tablet a column of icons,
 * on a computer a sidebar with names. The markup never changes, only the classes do.
 */
export function OneNav({ page, counts, onPage, onAdd }: OneNavProps) {
  const calm = useReducedMotion()
  return (
    <nav
      aria-label="Garden"
      className="z-20 flex shrink-0 border-t bg-sidebar pb-[env(safe-area-inset-bottom)] text-sm md:w-20 md:flex-col md:border-t-0 md:border-r md:pb-0 lg:w-60"
    >
      <p className="hidden h-16 items-center justify-center gap-2.5 md:flex lg:justify-start lg:px-5">
        <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className="size-6">
          <path d="M12 21v-9M12 12C12 7 8 5 4 5c0 5 3 7 8 7ZM12 15c0-4 3-6 8-6 0 4-3 6-8 6Z" />
        </svg>
        <span className="font-semibold tracking-tight max-lg:sr-only">Plot Nine</span>
      </p>
      <ul className="grid flex-1 grid-cols-5 md:flex md:flex-none md:flex-col md:gap-1 md:p-2 lg:px-3">
        {places.map((place, index) => {
          const active = page === place.id
          return (
            // The round button of a phone sits in the middle, so the last two move over.
            <li key={place.id} className={cn(index > 1 && "order-2 md:order-none")}>
              <button
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => onPage(place.id)}
                className="group/place relative flex h-15 w-full flex-col items-center justify-center gap-1 text-xs font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset aria-[current]:text-foreground lg:h-10 lg:flex-row lg:justify-start lg:gap-3 lg:px-3 lg:text-sm"
              >
                {active ? (
                  <motion.span
                    layoutId={calm ? undefined : "bottom-bar-open"}
                    transition={{ type: "spring", stiffness: 480, damping: 38 }}
                    className="absolute inset-x-3 top-0 h-0.5 bg-foreground md:inset-0 md:h-full md:rounded-lg md:bg-foreground/8"
                  />
                ) : null}
                <span className="relative">
                  <place.icon aria-hidden className="size-5 lg:size-4.5" />
                  {counts[place.id] ? (
                    <span aria-hidden className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[0.625rem] text-brand-foreground tabular-nums lg:hidden">{counts[place.id]}</span>
                  ) : null}
                </span>
                <span className="relative">{place.name}</span>
                {counts[place.id] ? (
                  <span className="relative ml-auto text-xs text-muted-foreground tabular-nums max-lg:sr-only">
                    {counts[place.id]}
                    <span className="sr-only"> open</span>
                  </span>
                ) : null}
              </button>
            </li>
          )
        })}
        <li className="order-1 flex items-center justify-center md:order-none md:pt-2">
          <button
            type="button"
            aria-label="Add a job"
            onClick={onAdd}
            className="flex size-11 items-center justify-center gap-2 rounded-lg bg-primary font-medium text-primary-foreground shadow-raised outline-none hover:bg-primary/85 focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px lg:h-9 lg:w-full"
          >
            <PlusIcon aria-hidden className="size-5 lg:size-4" />
            <span className="max-lg:hidden">Add a job</span>
          </button>
        </li>
      </ul>
      <p className="mt-auto hidden border-t p-5 text-muted-foreground lg:block">
        <span className="block font-medium text-foreground">Warm until Friday</span>
        No rain. Water in the evening.
      </p>
    </nav>
  )
}
