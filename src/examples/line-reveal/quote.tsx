"use client"

import * as React from "react"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { LineReveal } from "@/components/ui/line-reveal"
import { facePhoto } from "@/lib/sample-photos"

const quotes = [
  { name: "Tilda Ros", role: "Baker, Aarhus", text: "I stopped guessing how much dough to make. The numbers are there before I switch the lights on." },
  { name: "Kwame Osei", role: "Bike workshop, Leeds", text: "Customers see where their bike is without calling. We get two quiet hours a day back." },
  { name: "Petra Lind", role: "Plant nursery, Turku", text: "It took one afternoon to set up, and my mother uses it too." },
]

export default function LineRevealQuote() {
  const [at, setAt] = React.useState(0)
  const quote = quotes[at]
  const step = (by: number) => setAt((at + by + quotes.length) % quotes.length)

  return (
    <figure className="flex min-h-56 w-full max-w-md flex-col">
      <blockquote aria-live="polite" className="flex-1">
        <LineReveal key={at} stagger={0.07} duration={0.6} className="text-xl leading-snug font-medium tracking-tight">
          {quote.text}
        </LineReveal>
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t pt-4 text-sm">
        <Avatar size="lg">
          <AvatarImage src={facePhoto(quote.name)} alt="" />
          <AvatarFallback>{quote.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <div className="font-medium">{quote.name}</div>
          <div className="truncate text-muted-foreground">{quote.role}</div>
        </div>
        <Button variant="outline" size="icon" aria-label="Previous quote" onClick={() => step(-1)}>
          <ArrowLeftIcon />
        </Button>
        <Button variant="outline" size="icon" aria-label="Next quote" onClick={() => step(1)}>
          <ArrowRightIcon />
        </Button>
      </figcaption>
    </figure>
  )
}
