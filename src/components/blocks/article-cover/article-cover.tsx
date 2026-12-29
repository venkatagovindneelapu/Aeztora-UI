"use client"

import * as React from "react"
import { BookmarkIcon } from "lucide-react"
import { motion, useScroll, useTransform } from "motion/react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/ui/copy-button"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { facePhoto, samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

/** A wide photo with the title cut out of its lower corner. The picture drifts a little while the page scrolls. */
export function ArticleCover() {
  const root = React.useRef<HTMLElement>(null)
  const [saved, setSaved] = React.useState(false)
  const calm = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"])

  return (
    <header ref={root} className="w-full bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8">
        <figure className="relative">
          <div className="aspect-4/3 overflow-hidden sm:aspect-2/1 lg:aspect-[2.2/1]">
            {/* Sample photo. Put your own in its place. */}
            <motion.img
              src={samplePhoto("lighthouse-night")}
              alt="A lighthouse at the end of a stone causeway at night, its lamp lit over dark water"
              style={calm ? undefined : { y, scale: 1.12 }}
              className="size-full object-cover object-[50%_40%]"
            />
          </div>
          <figcaption className="mt-2 text-right text-xs text-muted-foreground lg:absolute lg:top-full lg:right-0 lg:max-w-72">
            The end of the Long Arm, ten past five in the morning. Photo by Ewan Strand
          </figcaption>
        </figure>

        <div className="relative max-w-4xl bg-background pt-6 lg:-mt-52 lg:pt-8 lg:pr-12">
          <p className="text-sm font-semibold text-brand">The long read</p>
          <h1 className="mt-5 font-heading text-[clamp(3.25rem,8.4vw,7rem)] leading-[0.88] font-semibold tracking-[-0.045em] text-balance">
            The wall that holds the town
          </h1>
          <p className="mt-6 max-w-2xl font-heading text-xl leading-8 text-pretty sm:text-2xl sm:leading-9">
            It was built for herring boats, by men paid in bread. A hundred and
            forty winters later the sea has learned to climb it, and Skarness has
            to decide how much higher to go.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-y border-foreground py-3">
          <div className="flex items-center gap-3">
            <Avatar size="lg">
              <AvatarImage src={facePhoto("Calum Reith")} alt="" />
              <AvatarFallback>CR</AvatarFallback>
            </Avatar>
            <p className="text-sm">
              <span className="font-medium">Calum Reith</span>
              <span className="block text-muted-foreground">
                Chief reporter, grew up on Fish Street
              </span>
            </p>
          </div>
          <dl className="flex gap-8 text-sm">
            <div>
              <dt className="text-xs text-muted-foreground">Published</dt>
              <dd>
                <time dateTime="2026-12-17">December 17, 2026</time>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Reading time</dt>
              <dd>7 minutes</dd>
            </div>
          </dl>
          <div className="flex gap-2">
            <Button
              variant="outline"
              aria-pressed={saved}
              onClick={() => setSaved((now) => !now)}
            >
              <BookmarkIcon
                data-icon="inline-start"
                className={cn("transition-colors", saved && "fill-current text-brand")}
              />
              {saved ? "Saved" : "Save"}
            </Button>
            <CopyButton
              variant="outline"
              value="https://skarnesspacket.example/the-wall-that-holds-the-town"
            >
              Copy link
            </CopyButton>
          </div>
        </div>
      </div>
    </header>
  )
}
