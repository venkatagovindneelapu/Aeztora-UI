"use client"

import * as React from "react"
import { HashIcon, SearchIcon, UsersRoundIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { facePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import { everything, type Found } from "./data"

function Picture({ item }: { item: Found }) {
  if (item.kind === "People") {
    return (
      <Avatar>
        <AvatarImage src={facePhoto(item.name)} alt="" />
        <AvatarFallback>{item.name[0]}</AvatarFallback>
      </Avatar>
    )
  }
  const Icon = item.kind === "Topics" ? HashIcon : UsersRoundIcon
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
      <Icon aria-hidden className="size-4" />
    </span>
  )
}

/** Finds people, communities and topics while you type. Arrow keys move, Enter opens, Escape closes. */
export function Search({ className }: { className?: string }) {
  const id = React.useId()
  const [text, setText] = React.useState("")
  const [open, setOpen] = React.useState(false)
  const [at, setAt] = React.useState(0)
  const links = React.useRef<(HTMLAnchorElement | null)[]>([])

  const words = text.trim().toLowerCase()
  const found = words
    ? everything.filter((item) => `${item.name} ${item.note} ${item.kind}`.toLowerCase().includes(words)).slice(0, 6)
    : everything.filter((_, index) => index % 3 === 0)

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape") return setOpen(false)
    if (event.key === "Enter" && open) {
      event.preventDefault()
      return links.current[at]?.click()
    }
    const step = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0
    if (!step || !found.length) return
    event.preventDefault()
    setOpen(true)
    setAt((now) => (now + step + found.length) % found.length)
  }

  return (
    <div
      className={cn("relative", className)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <SearchIcon aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
      <input
        role="combobox"
        aria-label="Search people, communities and topics"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-autocomplete="list"
        aria-activedescendant={open && found.length ? `${id}-${at}` : undefined}
        placeholder="Search Skerrow"
        value={text}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        onChange={(event) => {
          setText(event.target.value)
          setAt(0)
          setOpen(true)
        }}
        className="h-9 w-full rounded-lg border border-transparent bg-muted pr-3 pl-9 text-sm outline-none transition-colors placeholder:text-muted-foreground hover:border-input focus-visible:border-ring focus-visible:bg-background focus-visible:ring-3 focus-visible:ring-ring/50"
      />
      {open ? (
        <div className="absolute inset-x-0 top-full z-50 mt-2 min-w-72 rounded-xl bg-popover p-1.5 shadow-floating ring-1 ring-foreground/10 duration-150 animate-in fade-in-0 motion-safe:slide-in-from-top-1">
          <p className="px-2 pt-1 pb-1.5 text-xs text-muted-foreground" aria-live="polite">
            {!words ? "Often visited" : found.length ? `${found.length} found` : `Nothing called “${text.trim()}”. Try a place or a craft.`}
          </p>
          <ul id={`${id}-list`} role="listbox" aria-label="Results">
            {found.map((item, index) => (
              <li key={item.name} id={`${id}-${index}`} role="option" aria-selected={index === at}>
                <a
                  ref={(node) => {
                    links.current[index] = node
                  }}
                  href={item.href}
                  tabIndex={-1}
                  onPointerMove={() => setAt(index)}
                  className={cn("flex items-center gap-2.5 rounded-lg px-2 py-1.5 outline-none", index === at && "bg-accent")}
                >
                  <Picture item={item} />
                  <span className="grid min-w-0 leading-snug">
                    <span className="truncate text-sm font-medium">{item.name}</span>
                    <span className="truncate text-xs text-muted-foreground">{item.note}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
