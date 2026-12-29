"use client"

import * as React from "react"
import { MousePointer2Icon } from "lucide-react"
import { useInView, useReducedMotion } from "motion/react"

import { Pattern } from "@/components/ui/pattern"
import { cn } from "@/lib/utils"

import { people, walks } from "./data"
import { Harbour } from "./harbour"
import { Person } from "./person"

type Walker = keyof typeof walks
const walkers = Object.keys(walks) as Walker[]

/** The spreads before and after, still empty. */
function Neighbour({ pages, className }: { pages: [string, string]; className: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "absolute inset-y-0 grid w-full grid-cols-2 divide-x divide-foreground/20 rounded-xs border border-foreground/20 bg-background font-mono text-[0.625rem] text-muted-foreground",
        className
      )}
    >
      <Pattern variant="diagonal" size={7} className="text-foreground/8 dark:text-foreground/8" />
      <span className="relative flex items-end p-2">{pages[0]}</span>
      <span className="relative flex items-end justify-end p-2">{pages[1]}</span>
    </div>
  )
}

/** Always dark, so the two white pages are the brightest thing in the grid. */
export function Spread() {
  const box = React.useRef<HTMLDivElement>(null)
  const inView = useInView(box, { amount: 0.4 })
  const still = useReducedMotion()
  const [turn, setTurn] = React.useState(0)
  const [held, setHeld] = React.useState(false)
  const [followed, setFollowed] = React.useState<Walker | null>(null)
  const running = inView && !still && !held

  React.useEffect(() => {
    if (!running) return
    const timer = setInterval(() => setTurn((now) => now + 1), 1500)
    return () => clearInterval(timer)
  }, [running])

  // One person moves at a time.
  const spotOf = (id: Walker) => {
    const index = walkers.indexOf(id)
    const moves = Math.floor((turn + walkers.length - 1 - index) / walkers.length)
    return walks[id][moves % walks[id].length]
  }
  const target = followed ? spotOf(followed) : null

  return (
    <div
      ref={box}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      className="dark relative isolate flex min-h-80 flex-1 flex-col overflow-clip rounded-lg bg-background text-foreground ring-1 ring-foreground/10"
    >
      <Pattern variant="dots" size={18} className="-z-1" />
      <div className="absolute inset-x-0 top-12 bottom-0 grid place-items-center px-4 pb-4 [container-type:size]">
        <div
          className="relative grid aspect-[2/1.28] w-[min(100%,138cqh)] grid-cols-2 rounded-xs shadow-overlay transition-[scale,translate] duration-700 ease-in-out motion-reduce:transition-none"
          style={
            target
              ? { scale: "1.7", translate: `${(50 - target.x) * 1.35}% ${(50 - target.y) * 1.35}%` }
              : { scale: "1", translate: "0 0" }
          }
        >
          <Neighbour pages={["20", "21"]} className="right-[105%]" />
          <Neighbour pages={["24", "25"]} className="left-[105%]" />
          <div className="flex flex-col rounded-l-xs border-r border-background/15 bg-foreground p-[7%] text-background">
            <p className="font-serif text-[clamp(0.9rem,3.6cqw,1.6rem)] leading-[1.02] tracking-tight">
              The harbour that moved
            </p>
            <div className="mt-[8%] columns-2 gap-[6%] font-serif text-[clamp(0.3rem,1.05cqw,0.48rem)] leading-[1.55] text-background/80">
              When the channel silted up, the town did not dredge it. It took the quay apart,
              numbered the stones, and built it again to the east. The work took two winters. Every
              house on Quay Street still faces the old water, and on a very low tide you can walk
              out to the first bollard and read a painted 214 on its side. Nobody has painted over
              it. The harbour master says it is not his to paint.
            </div>
            <p className="mt-auto font-mono text-[clamp(0.3rem,0.95cqw,0.45rem)] text-background/60">22</p>
          </div>
          <div className="flex flex-col rounded-r-xs bg-foreground p-[7%] text-background">
            <Harbour className="w-full flex-1 border border-background/20" />
            <p className="mt-[4%] font-serif text-[clamp(0.3rem,1.05cqw,0.48rem)] text-background/70 italic">
              The new quay in 1913, drawn from the ferry
            </p>
            <p className="mt-[5%] text-right font-mono text-[clamp(0.3rem,0.95cqw,0.45rem)] text-background/60">23</p>
          </div>

          {walkers.map((id) => {
            const spot = spotOf(id)
            return (
              <div
                key={id}
                aria-hidden
                className={cn(
                  "absolute flex origin-top-left items-start transition-[left,top,scale,opacity] duration-700 ease-in-out motion-reduce:transition-none",
                  followed && followed !== id && "opacity-30"
                )}
                style={{ left: `${spot.x}%`, top: `${spot.y}%`, scale: followed ? "0.65" : "1" }}
              >
                <MousePointer2Icon
                  className="size-4 stroke-foreground"
                  style={{ fill: people[id].color }}
                />
                <span
                  className="mt-3 -ml-0.5 rounded-sm px-1.5 py-px text-[0.6875rem] font-medium text-background shadow-floating"
                  style={{ background: people[id].color }}
                >
                  {people[id].name.split(" ")[0]}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      <div className="relative flex h-12 items-center gap-1 border-b bg-background px-3">
        {walkers.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={followed === id}
            aria-label={`Follow ${people[id].name}`}
            onClick={() => setFollowed(followed === id ? null : id)}
            className={cn(
              "rounded-sm border-2 border-transparent p-0.5 outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
              followed === id ? "" : "hover:border-foreground/25"
            )}
            style={followed === id ? { borderColor: people[id].color } : undefined}
          >
            <Person id={id} />
          </button>
        ))}
        <p className="ml-auto truncate pl-3 text-xs text-muted-foreground">
          {followed && target ? (
            <>
              <span className="font-medium text-foreground">{people[followed].name}</span>, {target.does}
            </>
          ) : (
            "Spread 22 to 23, everyone in view"
          )}
        </p>
      </div>
    </div>
  )
}
