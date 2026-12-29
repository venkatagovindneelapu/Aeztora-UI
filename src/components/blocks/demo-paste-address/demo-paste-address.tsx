"use client"

import * as React from "react"
import { CheckIcon, TriangleAlertIcon } from "lucide-react"
import { CopyButton } from "@/components/ui/copy-button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { MarkedText } from "./marked-text"
import { ParcelLabel } from "./parcel-label"
import { readAddress, samples, tidy, type Kind } from "./read-address"

const needed: Kind[] = ["name", "street", "postcode", "city"]

export function DemoPasteAddress() {
  const [text, setText] = React.useState(samples[0].text)
  const [flight, setFlight] = React.useState(0)
  const root = React.useRef<HTMLDivElement>(null)
  const label = React.useRef<HTMLDivElement>(null)
  const { pieces, country } = React.useMemo(() => readAddress(text), [text])
  const missing = needed.filter((kind) => !pieces.some((piece) => piece.kind === kind))
  const printed = [...["name", "company", "street", "extra"].map((kind) => pieces.find((piece) => piece.kind === kind)?.value), ["postcode", "city"].map((kind) => pieces.find((piece) => piece.kind === kind)?.value).filter(Boolean).join(" "), country].flatMap((line) => (line ? [tidy(line)] : [])).join("\n")

  // After a new text arrives, every piece starts where it stood in the text and flies to its line.
  React.useEffect(() => {
    if (!flight || !root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const lines = [...(label.current?.querySelectorAll<HTMLElement>("[data-line]") ?? [])]
    const runs = lines.flatMap((line, i) => {
      const mark = root.current?.querySelector(`[data-piece="${line.dataset.line}"]`)
      if (!mark) return []
      const from = mark.getBoundingClientRect()
      const to = line.getBoundingClientRect()
      return line.animate(
        [
          { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px)`, opacity: 0.2 },
          { opacity: 1, offset: 0.35 },
          { transform: "translate(0, 0)", opacity: 1 },
        ],
        { duration: 620, delay: i * 55, easing: "cubic-bezier(0.22, 0.9, 0.3, 1)", fill: "backwards" }
      )
    })
    return () => runs.forEach((run) => run.cancel())
  }, [flight])

  const load = (next: string) => {
    setText(next)
    setFlight((n) => n + 1)
  }

  return (
    <section className="w-full bg-background py-16 text-foreground sm:py-24">
      <div ref={root} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="max-w-4xl font-heading text-4xl leading-[1.02] font-semibold tracking-tight text-balance sm:text-6xl">People write addresses anywhere. Paste it all.</h2>

        <div className="mt-10 grid items-start gap-x-12 gap-y-8 sm:mt-14 lg:grid-cols-[1.15fr_1fr]">
          <div className="lg:sticky lg:top-8">
            <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="text-sm text-muted-foreground">Try one of these, or write your own</span>
              <ToggleGroup aria-label="Examples" spacing={1} value={samples.filter((item) => item.text === text).map((item) => item.id)} onValueChange={(value) => load(samples.find((item) => item.id === value[0])?.text ?? text)}>
                {samples.map((item) => (
                  <ToggleGroupItem key={item.id} value={item.id} variant="outline">
                    {item.name}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
            <div className="border shadow-raised">
              <MarkedText text={text} pieces={pieces} onText={setText} />
            </div>
            <p className="mt-3 text-sm text-muted-foreground">It is read here on the page. Nothing you paste is sent anywhere.</p>
          </div>

          <div>
            <ParcelLabel ref={label} pieces={pieces} country={country} />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p role="status" className="flex items-center gap-2 text-sm">
                {missing.length ? <TriangleAlertIcon className="size-4 text-warning" aria-hidden /> : <CheckIcon className="size-4 text-success" aria-hidden />}
                {missing.length ? `Still missing: ${missing.join(", ")}` : `Ready to print. ${pieces.length} pieces found.`}
              </p>
              <CopyButton value={printed} variant="outline" size="default">
                Copy the address
              </CopyButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
