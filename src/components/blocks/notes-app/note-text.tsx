"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

import { Checkbox } from "@/components/ui/checkbox"

import { readBlocks, type Block } from "./model"

/** Bold, italic and code inside a line. */
function Inline({ children }: { children: string }) {
  return children.split(/(\*\*[^*]+\*\*|_[^_]+_|`[^`]+`)/).map((part, i) => {
    if (i % 2 === 0) return part
    if (part.startsWith("**")) return <strong key={i} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>
    if (part.startsWith("_")) return <em key={i}>{part.slice(1, -1)}</em>
    return (
      <code key={i} className="rounded-sm bg-muted px-1 py-0.5 font-mono text-[0.85em] ring-1 ring-foreground/5">
        {part.slice(1, -1)}
      </code>
    )
  })
}

function Part({ block, onTick }: { block: Block; onTick: (line: number) => void }) {
  switch (block.type) {
    case "heading":
      return (
        <h2 id={`line-${block.line}`} className="mt-8 mb-2 scroll-mt-6 text-lg font-semibold tracking-tight first:mt-0">
          <Inline>{block.text}</Inline>
        </h2>
      )
    case "quote":
      return (
        <blockquote className="my-6 border-l-2 border-foreground pl-4 text-xl leading-snug font-medium tracking-tight text-balance">
          <Inline>{block.text}</Inline>
        </blockquote>
      )
    case "tasks":
      return (
        <ul className="my-3 divide-y rounded-lg bg-card shadow-raised ring-1 ring-foreground/10">
          {block.items.map((item) => (
            <li key={item.line}>
              <label className="flex cursor-pointer items-start gap-3 px-3 py-2 transition-colors hover:bg-muted/50">
                <Checkbox checked={item.done} onCheckedChange={() => onTick(item.line)} className="mt-1" />
                <span className={cn(item.done && "text-muted-foreground line-through decoration-foreground/30")}>
                  <Inline>{item.text}</Inline>
                </span>
              </label>
            </li>
          ))}
        </ul>
      )
    case "list": {
      const List = block.ordered ? "ol" : "ul"
      return (
        <List className="my-3 grid gap-1.5">
          {block.items.map((item, i) => (
            <li key={item.line} className="grid grid-cols-[1.25rem_minmax(0,1fr)]">
              <span aria-hidden className="text-muted-foreground tabular-nums">
                {block.ordered ? `${i + 1}.` : "–"}
              </span>
              <span>
                <Inline>{item.text}</Inline>
              </span>
            </li>
          ))}
        </List>
      )
    }
    default:
      return (
        <p className="my-3 text-pretty first:mt-0">
          <Inline>{block.text}</Inline>
        </p>
      )
  }
}

/** The note as it reads. Tasks can be ticked without going into the editor. */
export function NoteText({ body, onTick }: { body: string; onTick: (line: number) => void }) {
  const blocks = readBlocks(body)
  if (!blocks.length) return <p className="text-muted-foreground">This note is empty. Press Write to start.</p>
  return (
    <div className="text-[0.9375rem] leading-relaxed">
      {blocks.map((block) => (
        <Part key={block.line} block={block} onTick={onTick} />
      ))}
    </div>
  )
}

/** Marks what was searched for. */
export function Found({ text, query }: { text: string; query: string }) {
  const at = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1
  if (at < 0) return text
  return (
    <>
      {text.slice(0, at)}
      <mark className="rounded-xs bg-brand/20 text-foreground">{text.slice(at, at + query.length)}</mark>
      {text.slice(at + query.length)}
    </>
  )
}
