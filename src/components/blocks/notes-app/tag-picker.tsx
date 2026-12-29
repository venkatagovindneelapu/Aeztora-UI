"use client"

import * as React from "react"
import { TagIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/ui/popover"

import { colorOf } from "./data"

/** The tags of one note. Tick to add, or type a new one. */
export function TagPicker({
  tags,
  chosen,
  onChange,
}: {
  tags: string[]
  chosen: string[]
  onChange: (tags: string[]) => void
}) {
  const [text, setText] = React.useState("")
  const all = [...new Set([...tags, ...chosen])]

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {chosen.map((tag) => (
        <span key={tag} className="flex h-6 items-center gap-1.5 rounded-md border px-2 text-xs font-medium">
          <span aria-hidden style={{ background: colorOf(tag) }} className="size-2 rounded-xs" />
          {tag}
        </span>
      ))}
      <Popover>
        <PopoverTrigger render={<Button variant="ghost" size="xs" className="text-muted-foreground" />}>
          <TagIcon data-icon="inline-start" />
          {chosen.length ? "Edit tags" : "Add a tag"}
        </PopoverTrigger>
        <PopoverContent align="start" className="w-56 gap-1 p-1.5">
          <PopoverTitle className="sr-only">Tags of this note</PopoverTitle>
          {all.map((tag) => (
            <label key={tag} className="flex h-8 cursor-pointer items-center gap-2.5 rounded-md px-2 hover:bg-muted">
              <Checkbox
                checked={chosen.includes(tag)}
                onCheckedChange={(on) => onChange(on ? [...chosen, tag] : chosen.filter((item) => item !== tag))}
              />
              <span className="min-w-0 truncate">{tag}</span>
              <span aria-hidden style={{ background: colorOf(tag) }} className="ml-auto size-2 rounded-xs" />
            </label>
          ))}
          <form
            className="border-t pt-1.5"
            onSubmit={(event) => {
              event.preventDefault()
              const tag = text.trim()
              if (tag && !chosen.includes(tag)) onChange([...chosen, tag])
              setText("")
            }}
          >
            <Input
              size="sm"
              aria-label="New tag"
              placeholder="New tag, then Enter"
              maxLength={24}
              value={text}
              onChange={(event) => setText(event.target.value)}
            />
          </form>
        </PopoverContent>
      </Popover>
    </div>
  )
}
