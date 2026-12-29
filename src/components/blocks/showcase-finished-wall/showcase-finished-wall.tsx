"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { facePhoto, samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { perKilo, pieces, type Clay } from "./data"

const euro = new Intl.NumberFormat("en-US", { style: "currency", currency: "EUR" })
const weight = (grams: number) => (grams < 1000 ? `${grams} g` : `${(grams / 1000).toLocaleString("en-US")} kg`)
const clays: ("All" | Clay)[] = ["All", "Stoneware", "Porcelain", "Red clay"]

export function ShowcaseFinishedWall() {
  const calm = useReducedMotion()
  const [up, setUp] = React.useState("pitcher")
  const [clay, setClay] = React.useState<"All" | Clay>("All")
  const shown = pieces.filter((piece) => clay === "All" || piece.clay === clay)
  const piece = pieces.find((item) => item.id === up)!
  const move = calm ? { duration: 0 } : ({ type: "spring", stiffness: 170, damping: 24 } as const)

  function filter(next: "All" | Clay) {
    setClay(next)
    if (next !== "All" && piece.clay !== next) setUp(pieces.find((item) => item.clay === next)!.id)
  }

  function step(by: number) {
    const at = shown.findIndex((item) => item.id === up)
    setUp(shown[(at + by + shown.length) % shown.length].id)
  }

  return (
    <section className="w-full bg-background py-16 text-foreground sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <h2 className="max-w-3xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl">All of this was a block of mud in March</h2>
          <ToggleGroup aria-label="Kind of clay" variant="tray" required value={[clay]} onValueChange={(value) => filter(value[0] as "All" | Clay)}>
            {clays.map((name) => (
              <ToggleGroupItem key={name} value={name}>
                {name}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        <div className="mt-8 grid grid-cols-4 gap-1.5 sm:mt-12 sm:grid-cols-6 sm:gap-2">
          <div className="relative col-span-4 row-span-4 aspect-square bg-muted sm:col-span-3 sm:col-start-3 sm:row-span-3 sm:row-start-1">
            <motion.img
              key={piece.id}
              layoutId={`showcase-wall-${piece.id}`}
              transition={move}
              src={samplePhoto(piece.photo)}
              alt={piece.alt}
              className="absolute inset-0 z-2 size-full object-cover shadow-floating ring-1 ring-foreground/10"
            />
          </div>

          <div className="col-span-4 border-b py-4 sm:col-span-3 sm:col-start-3 sm:row-start-4 sm:border-b-0 sm:py-0 sm:pt-2 sm:pl-1">
            <div className="flex items-start justify-between gap-4">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div key={piece.id} initial={{ opacity: 0, y: calm ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} aria-live="polite">
                  <h3 className="font-heading text-xl font-semibold tracking-tight lg:text-3xl">{piece.name}</h3>
                  <p className="mt-2 flex items-center gap-2 text-sm">
                    <Avatar size="sm">
                      <AvatarImage src={facePhoto(piece.maker)} alt="" />
                      <AvatarFallback>{piece.maker[0]}</AvatarFallback>
                    </Avatar>
                    {piece.maker}
                    <span className="text-muted-foreground max-lg:hidden">{piece.place}</span>
                  </p>
                </motion.div>
              </AnimatePresence>
              <div className="flex gap-1">
                <Button variant="outline" size="icon" aria-label="Piece before" onClick={() => step(-1)}>
                  <ArrowLeftIcon />
                </Button>
                <Button variant="outline" size="icon" aria-label="Next piece" onClick={() => step(1)}>
                  <ArrowRightIcon />
                </Button>
              </div>
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-4 border-t pt-3 text-sm sm:mt-2 lg:mt-5">
              <Fact term={piece.clay} value={weight(piece.grams)} />
              <Fact term="Clay cost" value={euro.format((piece.grams / 1000) * perKilo[piece.clay])} />
              <Fact term="Hands on" value={`${piece.hours} h`} />
            </dl>
          </div>

          {pieces.map((item, index) => {
            const off = clay !== "All" && item.clay !== clay
            return (
              <button
                key={item.id}
                type="button"
                disabled={off}
                aria-pressed={item.id === up}
                aria-label={`${item.name} by ${item.maker}`}
                onClick={() => setUp(item.id)}
                className={cn(
                  "relative aspect-square transition-[filter,opacity] duration-300 outline-none sm:row-start-(--row) hover:brightness-110 focus-visible:z-3 focus-visible:ring-3 focus-visible:ring-ring",
                  off && "opacity-20 grayscale",
                  // Eight hang on the left of the large one, four on the right.
                  index % 3 === 2 ? "sm:col-start-6" : index % 3 === 1 ? "sm:col-start-2" : "sm:col-start-1"
                )}
                style={{ "--row": Math.floor(index / 3) + 1 } as React.CSSProperties}
              >
                {item.id === up ? (
                  <span className="absolute inset-0 flex items-center justify-center border border-dashed border-foreground/25">
                    <span className="size-1.5 rounded-full bg-foreground/50" />
                  </span>
                ) : (
                  <motion.img
                    layoutId={`showcase-wall-${item.id}`}
                    transition={move}
                    src={samplePhoto(item.photo)}
                    alt=""
                    className="absolute inset-0 size-full object-cover"
                  />
                )}
              </button>
            )
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-6">
          <p className="max-w-lg text-pretty text-muted-foreground">Leem digs, cleans and presses three kinds of clay. A 10 kg block of stoneware is €24 and makes about thirty beach cups.</p>
          <Button size="lg" nativeButton={false} render={<a href="#clay" />}>
            Order a block
          </Button>
        </div>
      </div>
    </section>
  )
}

function Fact({ term, value }: { term: string; value: string }) {
  return (
    <div>
      <dt className="text-muted-foreground">{term}</dt>
      <dd className="font-medium tabular-nums">{value}</dd>
    </div>
  )
}
