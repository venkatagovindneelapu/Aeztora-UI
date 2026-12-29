import { ArrowRightIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { samplePhoto } from "@/lib/sample-photos"

import { contents } from "./data"

const label = "font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase"

/** The cover of the issue, so the masthead has a page under it. Put your own in its place. */
export function Cover() {
  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="grid gap-x-12 border-b lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
        <div className="py-12 sm:py-16 lg:border-r lg:pr-12">
          <p className={label}>No. 19 · 80 pages · Winter</p>
          <h1 className="mt-5 text-5xl font-semibold tracking-[-0.04em] text-balance sm:text-7xl">
            The keepers&rsquo; issue
          </h1>
          <p className="mt-5 max-w-lg text-pretty text-muted-foreground sm:text-lg">
            Three winters with the last people to live on a rock lighthouse, a
            tide table you can read without a degree, and a herring drifter
            that still goes out.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <Button size="lg" className="px-4">
              Buy this issue for €14
            </Button>
            <Button size="lg" variant="ghost" className="px-3">
              Read a story first
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </div>

          <figure className="mt-12">
            <img src={samplePhoto("lighthouse")} alt="A lighthouse on dark rocks under a heavy sky" className="aspect-16/9 w-full object-cover" />
            <figcaption className="mt-3 text-sm text-muted-foreground">
              The light at the end of the road, an hour before the storm.
            </figcaption>
          </figure>
        </div>

        <div className="py-12 max-lg:border-t sm:py-16">
          <h2 className={label}>In this issue</h2>
          <ol className="mt-4 border-t">
            {contents.map((entry) => (
              <li key={entry.title} className="border-b">
                <a
                  href="#"
                  className="group flex items-end gap-2 py-4 outline-none focus-visible:bg-muted"
                >
                  <span className="min-w-0">
                    <span className="block font-medium text-pretty underline-offset-4 group-hover:underline">
                      {entry.title}
                    </span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">{entry.by}</span>
                  </span>
                  <span aria-hidden className="mb-1.5 min-w-6 flex-1 border-b border-dotted border-foreground/30" />
                  <span className="font-mono text-sm tabular-nums">
                    <span className="sr-only">page </span>
                    {String(entry.page).padStart(2, "0")}
                  </span>
                </a>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-pretty text-muted-foreground">
            Four issues a year, printed in Glasgow on uncoated paper. A year
            costs €48 with post.
          </p>
        </div>
      </div>
    </main>
  )
}
