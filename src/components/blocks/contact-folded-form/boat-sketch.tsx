"use client"

import { cn } from "@/lib/utils"

import type { Answers } from "./data"

const FULL = 18

/** The boat from the answers, drawn to scale on a ruler of 18 metres. The part that needs work is marked. */
export function BoatSketch({ answers, className }: { answers: Answers; className?: string }) {
  const scale = answers.length / FULL
  const mark = (work: string) => (answers.work === work ? "stroke-brand" : "stroke-foreground")
  return (
    <figure className={cn("flex flex-col justify-end", className)}>
      <svg viewBox="0 0 400 330" role="img" aria-label={`A boat of ${answers.length} metres on a ruler of ${FULL} metres`} className="w-full overflow-visible fill-none">
        <g className="origin-[20px_292px] transition-transform duration-300 ease-out motion-reduce:transition-none" style={{ transform: `scale(${scale})` }}>
          <g transform="translate(20 222)" strokeWidth="2.5" strokeLinejoin="round" className="[&_*]:[vector-effect:non-scaling-stroke]">
            <path d="M200 -40V-215" className={cn("transition-colors", mark("Mast and rig"))} />
            <path d="M206 -205L352 -46H206ZM194 -190L70 -66H194Z" className={cn("fill-card transition-colors", mark("Mast and rig"))} strokeWidth="1.5" />
            <path d="M92 -40V-60H176L192 -40" className="stroke-foreground" />
            <path d="M142 38L156 70H214L226 38" className="stroke-foreground" />
            <path d="M0 -40H360C338 8 290 35 230 38H62C26 35 8 0 0 -40Z" className={cn("transition-colors", mark("Paint"), answers.work === "Paint" ? "fill-brand" : "fill-card")} />
            {answers.work === "Engine" ? <path d="M36 -14H84V14H36ZM36 0H12" className="fill-brand stroke-brand" /> : null}
            {answers.work === "It leaks" ? <path d="M262 -4L274 10L262 20L278 34M250 52V62M264 48V66M278 52V60" className="stroke-brand" strokeWidth="3" /> : null}
            {answers.work === "Winter bed" ? <path d="M-14 -34L200 -128L374 -34Z" className="fill-brand/25 stroke-brand" /> : null}
          </g>
        </g>
        <path d="M20 296H380" className="stroke-foreground/40" />
        {Array.from({ length: FULL + 1 }, (_, metre) => (
          <path key={metre} d={`M${20 + metre * 20} 296v${metre % 6 ? 6 : 12}`} className={metre <= answers.length ? "stroke-foreground" : "stroke-foreground/30"} />
        ))}
        {[0, 6, 12, 18].map((metre) => (
          <text key={metre} x={20 + metre * 20} y="324" textAnchor="middle" fontSize="11" className="fill-muted-foreground">
            {metre}
          </text>
        ))}
      </svg>
      <figcaption className="mt-3 truncate text-center text-sm text-muted-foreground">{answers.boat || "No name yet"}</figcaption>
    </figure>
  )
}
