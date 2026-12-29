"use client"

import * as React from "react"
import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { kinds, moments, noteCount, type KindId } from "./data"
import { Note } from "./note"

const only: KindId[] = ["needed"]

export function CookiesDiary() {
  const [on, setOn] = React.useState<KindId[]>(["needed", "comfort"])
  const [saved, setSaved] = React.useState(false)
  const kept = moments.flatMap((moment) => moment.notes).filter((note) => on.includes(note.kind)).length
  const choose = (next: KindId[]) => {
    setOn(next)
    setSaved(false)
  }

  return (
    <section className="w-full bg-background py-14 text-foreground sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm text-muted-foreground">Cookies at Wick and Shade</p>
        <h1 className="mt-2 max-w-3xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl">One visit, and what your browser writes down</h1>
        <p className="mt-5 max-w-xl text-lg text-pretty text-muted-foreground">A cookie is a small note that we ask your browser to keep. This is all of them, in the order they are written.</p>

        <div className="sticky top-0 z-20 -mx-4 mt-10 border-y bg-background px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
          <ul className="grid grid-cols-2 lg:grid-cols-4">
            {kinds.map((kind, index) => (
              <li key={kind.id} className={cn("lg:border-l lg:pl-5 lg:first:border-l-0 lg:first:pl-0", index % 2 && "border-l pl-4", index < 2 && "max-lg:border-b")}>
                <label className={cn("flex h-full items-center justify-between gap-3 py-3 pr-4 lg:pr-5", !kind.locked && "cursor-pointer")}>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium">{kind.name}</span>
                    <span className="hidden text-xs text-pretty text-muted-foreground sm:block">{kind.locked ? `${kind.text}, so they stay on` : kind.text}</span>
                  </span>
                  <Switch aria-label={kind.name} checked={on.includes(kind.id)} disabled={kind.locked} onCheckedChange={(checked) => choose(checked ? [...on, kind.id] : on.filter((id) => id !== kind.id))} />
                </label>
              </li>
            ))}
          </ul>
        </div>

        <ol>
          {moments.map((moment, row) => {
            const { effect } = moment
            const works = effect ? on.includes(effect.kind) : true
            return (
              <li key={moment.id} className="grid gap-x-10 gap-y-6 border-b py-9 sm:grid-cols-[6rem_1fr] lg:grid-cols-[7rem_minmax(0,1fr)_minmax(0,1.1fr)] lg:py-12">
                <p className="flex items-baseline gap-2 text-sm sm:block">
                  {moment.day ? <span className="block font-medium">{moment.day}</span> : null}
                  <span className="text-muted-foreground tabular-nums">{moment.time}</span>
                </p>
                <div>
                  <h2 className="font-heading text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl">{moment.you}</h2>
                  {effect ? (
                    <p key={String(works)} className={cn("mt-3 max-w-sm text-pretty", works ? "text-muted-foreground" : "text-foreground")}>
                      {works ? effect.on : effect.off}
                    </p>
                  ) : null}
                  {moment.photo ? (
                    // A sample photo. Put your own in its place.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={samplePhoto(moment.photo.name)} alt={moment.photo.alt} className="mt-5 aspect-3/2 w-full max-w-60 object-cover" />
                  ) : null}
                </div>
                {moment.notes.length ? (
                  <div className={cn("grid content-start gap-4 sm:col-start-2 lg:col-start-3", moment.notes.length > 1 && "sm:grid-cols-2")}>
                    {moment.notes.map((note, index) => (
                      <Note key={note.name} note={note} kept={on.includes(note.kind)} turn={((row + index) % 2 ? 1 : -1) * (moment.notes.length > 1 ? 0.8 : 0.6)} />
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground sm:col-start-2 lg:col-start-3">Nothing new is written. The browser only reads its notes to us.</p>
                )}
              </li>
            )
          })}
        </ol>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
          <p aria-live="polite" className="font-heading text-2xl font-semibold tracking-tight">
            {saved ? "Saved. You can change it here at any time." : `Your browser keeps ${kept} of ${noteCount} notes.`}
          </p>
          <div className="flex flex-wrap gap-2">
            <Button size="lg" onClick={() => setSaved(true)} disabled={saved}>
              Save this choice
            </Button>
            <Button size="lg" variant="outline" onClick={() => { setOn(only); setSaved(true) }}>
              Only the needed ones
            </Button>
          </div>
        </div>
        <p className="mt-8 max-w-xl text-sm text-pretty text-muted-foreground">You can also throw all notes away in your browser, under privacy. The basket is empty then, and we meet as strangers.</p>
      </div>
    </section>
  )
}
