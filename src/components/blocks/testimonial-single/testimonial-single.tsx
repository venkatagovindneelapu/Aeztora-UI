import { ArrowRightIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { facePhoto } from "@/lib/sample-photos"
import { Tray, TraySheet } from "@/components/ui/tray"

import { quote, results } from "./data"
import { MissedChart } from "./missed-chart"

export function TestimonialSingle() {
  return (
    <section
      aria-label={`What ${quote.name} says`}
      className="w-full bg-background text-foreground"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:px-8">
        <figure className="flex flex-col justify-between gap-10">
          <blockquote className="text-2xl leading-snug font-medium tracking-tight text-pretty text-muted-foreground sm:text-3xl sm:leading-[1.3] lg:text-4xl lg:leading-[1.25]">
            <p>
              {quote.text.split("*").map((part, index) =>
                index % 2 ? (
                  <span key={index} className="text-foreground">
                    {part}
                  </span>
                ) : (
                  part
                )
              )}
            </p>
          </blockquote>
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-t pt-6">
            <figcaption className="flex items-center gap-3.5 text-sm">
              <Avatar size="lg">
                <AvatarImage src={facePhoto(quote.name)} alt="" />
                <AvatarFallback>{quote.initials}</AvatarFallback>
              </Avatar>
              <span>
                <span className="block font-medium">
                  {quote.name}, {quote.role.toLowerCase()}
                </span>
                <span className="block text-muted-foreground">
                  {quote.company}, {quote.detail}
                </span>
              </span>
            </figcaption>
            <a
              href="#"
              className="group inline-flex items-center gap-1.5 rounded-sm text-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              Read how they did it
              <ArrowRightIcon
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </a>
          </div>
        </figure>

        <Tray className="self-start">
          <TraySheet className="p-5">
            <MissedChart />
          </TraySheet>
          <table className="mx-5 my-1.5 text-left">
            <thead className="sr-only">
              <tr>
                <th scope="col">Result</th>
                <th scope="col">Before</th>
                <th scope="col">After</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-foreground/10">
              {results.map((result) => (
                <tr key={result.name}>
                  <th scope="row" className="py-2.5 pr-4 font-normal">
                    {result.name}
                  </th>
                  <td className="py-2.5 pr-4 text-right whitespace-nowrap text-muted-foreground tabular-nums line-through decoration-foreground/30">
                    {result.before}
                  </td>
                  <td className="py-2.5 text-right font-medium whitespace-nowrap tabular-nums">
                    {result.after}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Tray>
      </div>
    </section>
  )
}
