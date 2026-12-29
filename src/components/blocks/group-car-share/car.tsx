"use client"

import { motion } from "motion/react"
import { DogIcon, PlusIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { facePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import { layouts, you, type Car as CarData, type Seat } from "./data"

/** One face. It keeps its identity on the whole page, so it travels when somebody changes seats. */
export function Rider({ name, className }: { name: string; className?: string }) {
  const calm = useReducedMotion()
  return (
    <motion.span layoutId={calm ? undefined : `rider-${name}`} transition={{ type: "spring", stiffness: 200, damping: 24 }} className={cn("relative z-10 block", className)}>
      <Avatar className={cn("size-11 ring-2 ring-background sm:size-12", name === you && "ring-brand")}>
        {name === "Biscuit" ? null : <AvatarImage src={facePhoto(name)} alt="" />}
        <AvatarFallback>{name === "Biscuit" ? <DogIcon className="size-5" /> : name[0]}</AvatarFallback>
      </Avatar>
    </motion.span>
  )
}

/** A car from above. Free seats are buttons, and the person you picked sits down there. */
export function Car({ car, picked, onSit, onLeave }: { car: CarData; picked: string | null; onSit: (seat: number) => void; onLeave: (seat: number) => void }) {
  const plan = layouts[car.seats]
  const at = (seat: Seat) => ({ left: `${seat.x}%`, top: `${seat.y}%` })
  return (
    <div className={cn("relative mx-auto w-44 sm:w-48", plan.long ? "aspect-[10/21]" : "aspect-[10/18]", car.tone)}>
      <svg aria-hidden viewBox={plan.long ? "0 0 100 210" : "0 0 100 180"} className="absolute inset-0 size-full">
        <Body height={plan.long ? 210 : 180} roof={plan.long ? 48 : 58} />
      </svg>
      <span className="absolute grid -translate-1/2 place-items-center" style={at(plan.driver)} title={`${car.driver} drives`}>
        <Rider name={car.driver} />
      </span>
      {plan.seats.map((seat, index) => {
        const name = car.riders[index]
        if (name === "Biscuit") {
          return (
            <span key={index} className="absolute -translate-1/2" style={at(seat)} title="Biscuit, the dog">
              <Rider name={name} />
            </span>
          )
        }
        return (
          <button
            key={index}
            type="button"
            disabled={!name && !picked}
            onClick={() => (name ? onLeave(index) : onSit(index))}
            aria-label={name ? `${name} sits here. Press to get out` : picked ? `Free seat. Put ${picked} here` : "Free seat"}
            title={name ?? undefined}
            className={cn(
              "absolute grid size-11 -translate-1/2 place-items-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/60 sm:size-12",
              !name && "border-2 border-dashed border-foreground/40 text-foreground transition-colors enabled:hover:border-solid enabled:hover:bg-foreground/15"
            )}
            style={at(seat)}
          >
            {name ? <Rider name={name} /> : <PlusIcon className="size-4" />}
          </button>
        )
      })}
    </div>
  )
}

function Body({ height: h, roof }: { height: number; roof: number }) {
  return (
    <g stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
      {[30, h - 48].map((y) => (
        <g key={y} className="fill-foreground/70" stroke="none">
          <rect x="1" y={y} width="7" height="24" rx="2" />
          <rect x="92" y={y} width="7" height="24" rx="2" />
        </g>
      ))}
      <path d={`M14 16 Q16 3 50 3 Q84 3 86 16 L93 40 V${h - 20} Q93 ${h - 4} 76 ${h - 4} H24 Q7 ${h - 4} 7 ${h - 20} V40 Z`} fill="currentColor" fillOpacity="0.32" />
      <path d={`M7 ${roof - 2} L0 ${roof - 9} M93 ${roof - 2} L100 ${roof - 9}`} strokeWidth="4" />
      <path d={`M16 ${roof} Q50 ${roof - 15} 84 ${roof} L79 ${roof + 13} Q50 ${roof + 4} 21 ${roof + 13} Z`} className="fill-background/70" />
      <path d={`M22 ${h - 25} Q50 ${h - 20} 78 ${h - 25} L82 ${h - 12} Q50 ${h - 7} 18 ${h - 12} Z`} className="fill-background/70" />
      <path d="M22 12 l-6 11 M78 12 l6 11" strokeWidth="4" strokeLinecap="round" />
    </g>
  )
}
