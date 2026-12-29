"use client"

import * as React from "react"
import { PauseIcon, PlayIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Slider } from "@/components/ui/slider"

import { Caption } from "./caption"
import { satellites } from "./data"
import { momentOf, pathOf, plot } from "./sky"
import { steps, type Pass } from "./use-pass"

const winds = [
  { name: "N", toward: 0 },
  { name: "E", toward: 90 },
  { name: "S", toward: 180 },
  { name: "W", toward: 270 },
]

export function SkyPlot({ pass }: { pass: Pass }) {
  const { satellite, part, step } = pass
  const now = momentOf(satellite, part)
  const path = pathOf(satellite)
  const facts = [
    { name: "Above the horizon", value: `${now.up}°` },
    { name: "Direction", value: `${now.toward}°` },
    { name: "Orbit", value: satellite.orbit },
  ]

  return (
    <div className="flex flex-1 flex-col p-5">
      <Caption title="Seen from Lerwick">
        <SegmentedControl
          size="sm"
          aria-label="Satellite"
          value={satellite.id}
          onValueChange={(value) => pass.choose(String(value))}
        >
          {satellites.map((item) => (
            <SegmentedControlItem key={item.id} value={item.id}>
              {item.name}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </Caption>

      <div
        className="relative my-4 grid min-h-72 flex-1 place-items-center"
        onPointerEnter={() => pass.setHeld(true)}
        onPointerLeave={() => pass.setHeld(false)}
      >
        <svg
          role="img"
          aria-label={`${satellite.name} is ${now.up} degrees above the horizon, toward ${now.toward} degrees`}
          viewBox="-116 -116 232 232"
          className="absolute inset-0 size-full fill-none stroke-foreground"
        >
          {[100, 66.67, 33.33].map((radius, i) => (
            <circle key={radius} r={radius} strokeWidth={i === 0 ? 0.8 : 0.5} opacity={i === 0 ? 0.6 : 0.28} />
          ))}
          <path d="M-100 0H100M0 -100V100" strokeWidth="0.5" opacity="0.28" />
          {Array.from({ length: 72 }, (_, i) => (
            <path
              key={i}
              d={`M0 -100V${i % 6 === 0 ? -94 : -97}`}
              transform={`rotate(${i * 5})`}
              strokeWidth="0.5"
              opacity="0.6"
            />
          ))}
          {winds.map((wind) => {
            const at = plot(-9, wind.toward)
            return (
              <text
                key={wind.name}
                x={at.x.toFixed(2)}
                y={at.y.toFixed(2)}
                textAnchor="middle"
                dominantBaseline="central"
                className="fill-muted-foreground stroke-none font-mono text-[7px]"
              >
                {wind.name}
              </text>
            )
          })}
          {[30, 60].map((up) => (
            <text key={up} x="2.5" y={-100 * (1 - up / 90) + 6.5} className="fill-muted-foreground stroke-none font-mono text-[5px]">
              {up}°
            </text>
          ))}

          {satellites.map((item) => (
            <path
              key={item.id}
              d={pathOf(item).line(1)}
              strokeWidth={item === satellite ? 0.8 : 0.5}
              strokeDasharray="1.5 2.5"
              opacity={item === satellite ? 0.9 : 0.35}
            />
          ))}
          <path d={path.line(part)} strokeWidth="2" strokeLinecap="round" />
          <path d={`M0 0L${now.point.x} ${now.point.y}`} strokeWidth="0.6" className="stroke-brand" />
          <circle r="2" className="fill-foreground stroke-none" />
          <g transform={`translate(${now.point.x} ${now.point.y})`}>
            <circle r="7" strokeWidth="0.8" className="fill-background" />
            <circle r="3" className="fill-brand stroke-none" />
          </g>
        </svg>
      </div>

      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="icon-sm"
          aria-label={pass.paused ? "Play the pass" : "Pause the pass"}
          onClick={() => pass.setPaused(!pass.paused)}
        >
          {pass.paused ? <PlayIcon /> : <PauseIcon />}
        </Button>
        <Slider
          className="flex-1"
          min={0}
          max={steps}
          value={step}
          thumbLabels={["Moment of the pass"]}
          formatValue={(value) => `${Math.round((value / steps) * 100)}% of the pass`}
          onValueChange={(value) => pass.scrub(Array.isArray(value) ? value[0] : (value as number))}
        />
      </div>

      <dl className="mt-5 grid grid-cols-3 divide-x border-t pt-4">
        {facts.map((fact) => (
          <div key={fact.name} className="px-3 first:pl-0 sm:px-4">
            <dd className="text-xl font-semibold tracking-tight whitespace-nowrap tabular-nums sm:text-2xl">{fact.value}</dd>
            <dt className="text-sm text-muted-foreground">{fact.name}</dt>
          </div>
        ))}
      </dl>
    </div>
  )
}
