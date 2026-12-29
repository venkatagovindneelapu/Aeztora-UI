import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import type { Card } from "./data"

/** Front and back of one card. The parent turns it. */
export function Postcard({ card, turned }: { card: Card; turned: boolean }) {
  return (
    <>
      <span aria-hidden={turned} className="absolute inset-0 border bg-card p-2 shadow-floating backface-hidden sm:p-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={samplePhoto(card.photo)} alt={card.alt} draggable={false} className="size-full object-cover" />
      </span>
      <span
        aria-hidden={!turned}
        className="absolute inset-0 grid rotate-y-180 grid-cols-[1.35fr_1fr] border bg-card p-4 text-left text-card-foreground shadow-floating backface-hidden sm:p-7"
      >
        <span className="flex flex-col border-r pr-3 sm:pr-6">
          <span className="text-xs text-muted-foreground sm:text-sm">
            {card.place}, {card.date}
          </span>
          <span className="mt-2 text-[0.8rem] leading-snug text-pretty italic sm:mt-5 sm:text-2xl sm:leading-relaxed">{card.text}</span>
          <span className="mt-auto text-sm font-medium italic sm:text-lg">Wren and Otis</span>
        </span>
        <span className="relative flex flex-col justify-end pl-3 sm:pl-6">
          <span className="absolute top-0 right-0 border-2 border-dashed border-foreground/25 p-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={samplePhoto(card.stamp)} alt="" className="h-12 w-10 object-cover sm:h-24 sm:w-20" />
          </span>
          <svg aria-hidden viewBox="0 0 150 80" className="absolute top-3 right-4 w-24 -rotate-6 fill-none stroke-foreground/70 sm:top-9 sm:right-9 sm:w-44" strokeWidth={1.6}>
            <circle cx={40} cy={40} r={32} />
            <circle cx={40} cy={40} r={23} />
            <path d="M76 24q8-6 16 0t16 0 16 0 16 0M78 34q8-6 16 0t16 0 16 0 14 0M78 45q8-6 16 0t16 0 16 0 14 0M76 56q8-6 16 0t16 0 16 0 16 0" />
            <text x={40} y={38} textAnchor="middle" className="fill-foreground stroke-none text-[9px] font-semibold">
              {card.date.split(" ")[0]}
            </text>
            <text x={40} y={49} textAnchor="middle" className="fill-foreground stroke-none text-[9px] font-semibold uppercase">
              {card.date.split(" ")[1].slice(0, 3)}
            </text>
          </svg>
          {["Lowfold Tents", "The repair room", "3 Mill Lane", "Harrow Bridge"].map((line, index) => (
            <span key={line} className={cn("border-b border-foreground/25 pt-1 text-[0.65rem] sm:pt-2.5 sm:text-sm", index === 0 && "font-medium")}>
              {line}
            </span>
          ))}
        </span>
      </span>
    </>
  )
}
