"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { LoadingBar } from "@/components/ui/loading-bar"
import { cn } from "@/lib/utils"
import { samplePhoto } from "@/lib/sample-photos"

// Sample photos. Put your own in their place.
const pages = [
  { name: "Kettles", photo: "kettle", alt: "A kettle", title: "Kettles for slow mornings", text: "Eleven kettles, from $48", wait: 1600 },
  { name: "Lamps", photo: "lamp-desk", alt: "A desk lamp", title: "Light where you work", text: "Nineteen lamps, from $64", wait: 2600 },
  { name: "Chairs", photo: "chair-2", alt: "A chair", title: "Chairs that stay", text: "Eight chairs, from $210", wait: 900 },
]

export default function LoadingBarDemo() {
  const [asked, setAsked] = React.useState(1)
  const [shown, setShown] = React.useState(0)
  const page = pages[shown]
  const loading = asked !== shown

  React.useEffect(() => {
    if (asked === shown) return
    const timer = setTimeout(() => setShown(asked), pages[asked].wait)
    return () => clearTimeout(timer)
  }, [asked, shown])

  return (
    <div className="relative w-full max-w-lg overflow-hidden rounded-xl bg-card text-sm shadow-raised ring-1 ring-foreground/10">
      <LoadingBar position="box" loading={loading} />
      <nav aria-label="Shop" className="flex items-center gap-1 border-b p-2">
        <span className="mr-auto px-2 font-heading font-semibold">Tarn</span>
        {pages.map((item, i) => (
          <Button key={item.name} size="sm" variant={i === asked ? "secondary" : "ghost"} aria-current={i === asked ? "page" : undefined} onClick={() => setAsked(i)}>
            {item.name}
          </Button>
        ))}
      </nav>
      <div aria-busy={loading} className={cn("grid grid-cols-[2fr_3fr] transition-opacity duration-300", loading && "opacity-60")}>
        <img src={samplePhoto(page.photo)} alt={page.alt} className="aspect-square size-full object-cover sm:aspect-4/3" />
        <div className="flex flex-col justify-end gap-1 p-4">
          <p className="font-heading text-xl font-semibold tracking-tight text-balance">{page.title}</p>
          <p className="text-foreground/80">{page.text}</p>
        </div>
      </div>
    </div>
  )
}
