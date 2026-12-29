"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { CopyButton } from "@/components/ui/copy-button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Slider } from "@/components/ui/slider"
import { SpotlightArea } from "@/components/ui/spotlight"
import { Switch } from "@/components/ui/switch"
import { accents, code, first, heights, looks, type Look } from "./data"
import { Cell } from "./cell"

/** The tracks of the open row and column are wider. Browsers can animate that, and the boxes only follow. */
const tracks = (open: number) => [0, 1, 2].map((index) => (index === open ? "1.75fr" : "1fr")).join(" ")

export function FeaturesStretchGrid() {
  const [look, setLook] = React.useState<Look>(first)
  const [open, setOpen] = React.useState(4)
  const set = <Key extends keyof Look>(key: Key, value: Look[Key]) => setLook((now) => ({ ...now, [key]: value }))
  const named = looks.find((item) => JSON.stringify(item.look) === JSON.stringify(look))?.name ?? ""
  const cell = (index: number) => ({ open: open === index, look, onOpen: () => setOpen(index) })
  const inset = Math.min(look.corner, 14)

  return (
    <section style={{ "--accent-now": `var(--${look.accent})` } as React.CSSProperties} className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <div className="max-w-2xl">
          <h2 style={{ fontWeight: look.weight }} className="font-heading text-4xl tracking-tight text-balance sm:text-5xl">Change this section until it looks like you</h2>
          <p className="mt-4 text-pretty text-muted-foreground">Tenon keeps the look of a product in nine values. The grid below uses them, so every handle you move changes all of it.</p>
        </div>
        <SegmentedControl aria-label="Ready looks" value={named} onValueChange={(name) => setLook(looks.find((item) => item.name === name)!.look)}>
          {looks.map((item) => (
            <SegmentedControlItem key={item.name} value={item.name}>
              {item.name}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>

      <SpotlightArea
        style={{ gap: look.gap, "--columns": tracks(open % 3), "--rows": tracks(Math.floor(open / 3)) } as React.CSSProperties}
        className="mt-12 grid transition-[grid-template-columns,grid-template-rows,gap] duration-400 ease-out motion-reduce:transition-none sm:grid-cols-2 lg:h-192 lg:grid-cols-(--columns) lg:grid-rows-(--rows)"
      >
        <Cell {...cell(0)} title="Corner" text="From sharp to round. Boxes inside a box get a smaller one, so the edges stay parallel.">
          <div aria-hidden className="mb-4 h-14 border-t-2 border-l-2 border-(--accent-now) bg-(--accent-now)/12 pt-2.5 pl-2.5" style={{ borderTopLeftRadius: look.corner * 2 }}>
            <div className="size-full border-t-2 border-l-2 border-(--accent-now)/60 bg-(--accent-now)/20" style={{ borderTopLeftRadius: Math.max(0, look.corner * 2 - 12) }} />
          </div>
          <Slider aria-label="Corner in pixels" min={0} max={28} value={look.corner} onValueChange={(value) => set("corner", value as number)} valueLabel="active" />
        </Cell>

        <Cell {...cell(1)} title="Gap" text="One distance between all things that belong together.">
          <div aria-hidden className="mb-4 flex h-14 items-end" style={{ gap: look.gap }}>
            {[0, 1, 2, 3].map((index) => (
              <span key={index} className="h-full flex-1 bg-(--accent-now)/70" style={{ borderRadius: inset / 2 }} />
            ))}
          </div>
          <Slider aria-label="Gap in pixels" min={0} max={28} value={look.gap} onValueChange={(value) => set("gap", value as number)} valueLabel="active" />
        </Cell>

        <Cell {...cell(2)} title="Line" text="How strong the edge of a box is. At zero only the shadow is left.">
          <div aria-hidden className="mb-4 flex h-14 items-center">
            <span className="block w-full bg-(--accent-now)" style={{ height: Math.max(look.line, 0.5) }} />
          </div>
          <Slider aria-label="Line in pixels" min={0} max={4} step={1} value={look.line} onValueChange={(value) => set("line", value as number)} marks />
        </Cell>

        <Cell {...cell(3)} title="Accent" text="The one colour for what is chosen, new or live. It has a pair for the dark.">
          <div role="group" aria-label="Accent colour" className="flex gap-1.5">
            {accents.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-label={item.name}
                aria-pressed={look.accent === item.id}
                onClick={() => set("accent", item.id)}
                style={{ borderRadius: inset }}
                className={cn("h-16 flex-1 outline-none ring-offset-2 ring-offset-card focus-visible:ring-3 focus-visible:ring-ring aria-pressed:ring-2 aria-pressed:ring-foreground", item.chip)}
              />
            ))}
          </div>
        </Cell>

        <Cell {...cell(4)} title="Titles" text="Weight and size of every title here, this one included.">
          <p aria-hidden style={{ fontWeight: look.weight }} className="mb-4 font-heading text-5xl leading-none tracking-tight text-(--accent-now)">
            Aa
          </p>
          <div className="grid gap-4">
            <Slider aria-label="Weight of titles" min={300} max={800} step={100} value={look.weight} onValueChange={(value) => set("weight", value as number)} valueLabel="active" />
            <Slider aria-label="Size of titles in pixels" min={16} max={30} value={look.size} onValueChange={(value) => set("size", value as number)} valueLabel="active" />
          </div>
        </Cell>

        <Cell {...cell(5)} title="Height" text="Four steps above the page. Each has a hard shadow close by and a soft one far away.">
          <SegmentedControl aria-label="Height" fullWidth value={look.height} onValueChange={(value) => set("height", value as Look["height"])}>
            {heights.map((item) => (
              <SegmentedControlItem key={item.id} value={item.id}>
                {item.name}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </Cell>

        <Cell {...cell(6)} title="Alignment" text="Left for tools, centred for shop windows.">
          <SegmentedControl aria-label="Alignment" fullWidth value={look.align} onValueChange={(value) => set("align", value as Look["align"])}>
            <SegmentedControlItem value="left">Left</SegmentedControlItem>
            <SegmentedControlItem value="center">Centre</SegmentedControlItem>
          </SegmentedControl>
        </Cell>

        <Cell {...cell(7)} title="Light" text="A soft light in the accent colour that follows the pointer over all nine cells.">
          <label className={cn("flex items-center gap-3 text-sm", look.align === "center" && "justify-center")}>
            <Switch size="lg" checked={look.light} onCheckedChange={(value) => set("light", value)} />
            {look.light ? "On" : "Off"}
          </label>
        </Cell>

        <Cell {...cell(8)} className="sm:max-lg:col-span-2" title="Take it with you" text="Six lines that every screen of your product reads.">
          <div className="flex items-end justify-between gap-3">
            <pre className="overflow-hidden text-left font-mono text-xs leading-4.5 whitespace-pre text-muted-foreground">{code(look)}</pre>
            <CopyButton value={code(look)} variant="outline" />
          </div>
        </Cell>
      </SpotlightArea>
    </section>
  )
}
