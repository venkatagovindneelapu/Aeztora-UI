import { MailIcon, PhoneIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/ui/copy-button"
import { facePhoto } from "@/lib/sample-photos"

import type { Topic } from "./data"

/** The one person who answers. */
export function PersonCard({ topic }: { topic: Topic }) {
  return (
    <div className="border bg-card text-card-foreground shadow-raised">
      <div className="flex items-end gap-4 border-b p-4 sm:gap-6 sm:p-6">
        {/* Sample photo. Put your own in its place. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={facePhoto(topic.who)} alt="" className="size-28 border object-cover sm:size-44" />
        <div className="min-w-0">
          <p className="text-sm text-muted-foreground">Ask for</p>
          <h3 className="mt-0.5 text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">{topic.who}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{topic.role}</p>
        </div>
      </div>
      <div className="grid gap-2 p-4 sm:p-6">
        <Button size="lg" className="h-11 justify-start px-4 text-base tabular-nums" nativeButton={false} render={<a href={`tel:${topic.phone.replaceAll(" ", "")}`} />}>
          <PhoneIcon data-icon="inline-start" />
          {topic.phone}
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" size="lg" className="h-11 min-w-0 flex-1 justify-start px-4" nativeButton={false} render={<a href={`mailto:${topic.email}`} />}>
            <MailIcon data-icon="inline-start" />
            <span className="truncate">{topic.email}</span>
          </Button>
          <CopyButton value={topic.email} variant="outline" aria-label="Copy the address" className="size-11" />
        </div>
        <dl className="mt-3 grid gap-3 text-sm">
          <div className="grid grid-cols-[5.5rem_minmax(0,1fr)]">
            <dt className="text-muted-foreground">At the desk</dt>
            <dd>{topic.hours}</dd>
          </div>
          <div className="grid grid-cols-[5.5rem_minmax(0,1fr)]">
            <dt className="text-muted-foreground">How fast</dt>
            <dd>{topic.speed}</dd>
          </div>
          <div className="grid grid-cols-[5.5rem_minmax(0,1fr)]">
            <dt className="text-muted-foreground">Have ready</dt>
            <dd className="text-pretty">{topic.have}</dd>
          </div>
        </dl>
      </div>
    </div>
  )
}
