"use client"

import * as React from "react"
import { motion, useScroll } from "motion/react"

import { facePhoto } from "@/lib/sample-photos"

import { parts } from "./data"
import { PartRow } from "./part-row"

/** A long quote you read by scrolling. Words turn to ink, and what she talks about turns up beside them. */
export function TestimonialReadAlong() {
  const quote = React.useRef<HTMLQuoteElement>(null)
  const { scrollYProgress } = useScroll({ target: quote, offset: ["start 0.8", "end 0.6"] })

  return (
    <section aria-label="A letter from an island kitchen" className="w-full py-16 sm:py-24">
      <figure className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <blockquote ref={quote} className="space-y-14 sm:space-y-24">
          {parts.map((part) => (
            <PartRow key={part.photo} part={part} />
          ))}
        </blockquote>
        {/* The signature. Its line is full when the quote has been read. */}
        <figcaption className="relative mx-auto mt-14 flex w-fit items-center gap-3 border bg-background p-1.5 pr-5 text-sm shadow-floating sm:mt-24">
          <img src={facePhoto("Ingrid")} alt="" className="size-10 object-cover" />
          <span>
            <span className="block font-medium">Ingrid Mikkelsen</span>
            <span className="block text-muted-foreground">Cook on Skarholmen, uses Larder</span>
          </span>
          <motion.span aria-hidden style={{ scaleX: scrollYProgress }} className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-brand" />
        </figcaption>
      </figure>
    </section>
  )
}
