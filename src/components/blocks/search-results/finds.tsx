"use client"

import { cn } from "@/lib/utils"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { facePhoto } from "@/lib/sample-photos"
import { Badge } from "@/components/ui/badge"

import { kinds, type Find, type Kind } from "./data"
import { MapDrawing, Photo } from "./drawings"
import { Marked, SaveButton, Tape } from "./parts"

export type FindProps = {
  words: string
  saved: string[]
  onSave: (id: string) => void
}

const Facts = ({ item, className }: { item: Find; className?: string }) => (
  <p className={cn("flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-muted-foreground tabular-nums", className)}>
    {item.kind === "person" ? null : <span>{item.year}</span>}
    <span>{item.place}</span>
    <span className="font-mono">{item.ref}</span>
    {item.free ? <span className="text-foreground">Free to reuse</span> : null}
  </p>
)

/** The strongest find, on ink, with room for its picture. */
export function BestFind({ item, words, saved, onSave }: FindProps & { item: Find }) {
  return (
    <article className="dark grid overflow-hidden rounded-xl bg-background text-foreground shadow-floating ring-1 ring-foreground/15 md:grid-cols-[1.15fr_1fr]">
      <div className="min-h-52 border-b md:border-r md:border-b-0">
        {item.kind === "map" ? (
          <MapDrawing className="h-full" />
        ) : (
          <Photo scene={item.scene ?? "tower"} className="aspect-auto h-full bg-card" />
        )}
      </div>
      <div className="flex flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <Badge variant="outline">Best match</Badge>
          <SaveButton title={item.title} saved={saved.includes(item.id)} onSave={() => onSave(item.id)} />
        </div>
        <h3 className="mt-4 text-2xl leading-tight font-semibold tracking-tight text-balance">
          <Marked text={item.title} words={words} />
        </h3>
        <p className="mt-1.5 text-sm text-muted-foreground">{item.by}</p>
        <p className="mt-4 text-sm leading-relaxed text-pretty">
          <Marked text={item.text} words={words} />
        </p>
        <Facts item={item} className="mt-auto pt-6" />
      </div>
    </article>
  )
}

/** Every kind looks like what it is: prints, sheets, handwriting, a player, a face. */
export function FindGroup({ kind, items, ...props }: FindProps & { kind: Kind; items: Find[] }) {
  return (
    <ul
      className={cn(
        kind === "photo" && "grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 max-md:[&>li:first-child:nth-last-child(odd)]:col-span-2",
        kind === "map" && "grid gap-4 md:grid-cols-2",
        kind === "person" && "grid gap-3 md:grid-cols-2",
        (kind === "letter" || kind === "tape") && "divide-y border-y"
      )}
    >
      {items.map((item) => (
        <li key={item.id} className="min-w-0">
          <FindCard item={item} {...props} />
        </li>
      ))}
    </ul>
  )
}

function FindCard({ item, words, saved, onSave }: FindProps & { item: Find }) {
  const save = <SaveButton title={item.title} saved={saved.includes(item.id)} onSave={() => onSave(item.id)} />
  const title = <Marked text={item.title} words={words} />
  const text = <Marked text={item.text} words={words} />

  if (item.kind === "photo")
    return (
      <article className="group/print">
        <div className="rounded-lg bg-card p-1.5 shadow-raised ring-1 ring-foreground/10 transition-[translate,box-shadow] duration-200 group-hover/print:-translate-y-0.5 group-hover/print:shadow-floating motion-reduce:transition-none">
          <Photo scene={item.scene ?? "tower"} className="rounded-xs" />
        </div>
        <div className="mt-2.5 flex items-start gap-1">
          <h3 className="min-w-0 flex-1 text-sm leading-snug font-medium text-pretty">{title}</h3>
          <span className="-mt-1 -mr-1">{save}</span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground tabular-nums">
          {item.by}, {item.year}
        </p>
      </article>
    )

  if (item.kind === "map")
    return (
      <article className="h-full overflow-hidden rounded-xl bg-card shadow-raised ring-1 ring-foreground/10">
        <MapDrawing shift={(item.year * 7) % 140} className="aspect-5/2 border-b" />
        <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-medium">{title}</h3>
            <span className="-mt-1 -mr-1.5">{save}</span>
          </div>
          <p className="mt-1 text-sm text-pretty text-muted-foreground">{text}</p>
          <Facts item={item} className="mt-3" />
        </div>
      </article>
    )

  if (item.kind === "person")
    return (
      <article className="flex h-full items-start gap-3.5 rounded-xl bg-card p-4 shadow-raised ring-1 ring-foreground/10">
        <Avatar size="lg">
          <AvatarImage src={facePhoto(item.title)} alt="" />
          <AvatarFallback>{item.title.split(" ").map((part) => part[0]).join("")}</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1 text-sm">
          <h3 className="font-medium">{title}</h3>
          <p className="text-xs leading-5 text-muted-foreground">
            <Marked text={item.by} words={words} />
          </p>
          <p className="mt-1.5 text-pretty">{text}</p>
        </div>
        <span className="-mt-1 -mr-1.5">{save}</span>
      </article>
    )

  return (
    <article className="grid gap-x-8 gap-y-2 py-5 md:grid-cols-[13rem_1fr]">
      <div className="text-sm">
        <p className="font-medium tabular-nums">{item.by}</p>
        <Facts item={item} className="mt-1" />
      </div>
      <div className="min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base leading-snug font-semibold tracking-tight">{title}</h3>
          <span className="-mt-1">{save}</span>
        </div>
        <p
          className={cn(
            "mt-1.5 max-w-prose text-sm leading-relaxed text-pretty text-muted-foreground",
            item.kind === "letter" && "border-l-2 border-foreground/15 pl-3.5"
          )}
        >
          {text}
        </p>
        {item.seconds ? (
          <div className="mt-3 max-w-xl">
            <Tape title={item.title} seconds={item.seconds} />
          </div>
        ) : null}
      </div>
    </article>
  )
}

export const kindLabel = (kind: Kind) => kinds.find((item) => item.id === kind)!.label
