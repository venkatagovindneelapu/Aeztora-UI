"use client"

import { Radio } from "@base-ui/react/radio"
import { CheckIcon, MergeIcon, Trash2Icon } from "lucide-react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

import { tones, type Tag, type Tone } from "./data"

/** One tag in hand: its name, its colour, and a way to throw it out. */
export function OneTag({
  tag,
  onChange,
  onRemove,
}: {
  tag: Tag
  onChange: (values: Partial<Tag>) => void
  onRemove: () => void
}) {
  return (
    <div className="grid gap-5">
      <Field>
        <FieldLabel htmlFor="settings-tags-name">Name</FieldLabel>
        <Input
          id="settings-tags-name"
          value={tag.name}
          maxLength={28}
          onChange={(event) => onChange({ name: event.target.value })}
          onBlur={() => !tag.name.trim() && onChange({ name: "no name" })}
        />
      </Field>
      <div>
        <p id="settings-tags-colour" className="text-sm font-medium">
          Colour
        </p>
        <RadioGroup
          value={tag.tone}
          onValueChange={(value) => onChange({ tone: value as Tone })}
          aria-labelledby="settings-tags-colour"
          className="mt-2 flex gap-1"
        >
          {tones.map((tone) => (
            <Radio.Root
              key={tone.id}
              value={tone.id}
              aria-label={tone.name}
              title={tone.name}
              className={cn(
                "size-8 cursor-pointer rounded-lg outline-none ring-offset-2 ring-offset-background focus-visible:ring-3 focus-visible:ring-ring/50 data-checked:ring-2 data-checked:ring-foreground",
                tone.line
              )}
            />
          ))}
        </RadioGroup>
      </div>
      <dl className="grid grid-cols-2 border-y py-3 text-sm">
        <div>
          <dt className="text-muted-foreground">Used</dt>
          <dd className="font-medium tabular-nums">{tag.uses} times</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Last time</dt>
          <dd className="font-medium">{tag.last}</dd>
        </div>
      </dl>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">Pick a second one to merge.</p>
        <Button variant="destructive" onClick={onRemove}>
          <Trash2Icon data-icon="inline-start" />
          Delete
        </Button>
      </div>
    </div>
  )
}

/** Several in hand: which name stays. */
export function ManyTags({
  tags,
  keep,
  onKeep,
  onMerge,
}: {
  tags: Tag[]
  keep: string
  onKeep: (id: string) => void
  onMerge: () => void
}) {
  const total = tags.reduce((sum, tag) => sum + tag.uses, 0)
  return (
    <div>
      <p id="settings-tags-keep" className="text-sm font-medium">
        Which name stays?
      </p>
      <RadioGroup
        value={keep}
        onValueChange={(value) => onKeep(value as string)}
        aria-labelledby="settings-tags-keep"
        className="mt-2 gap-0 border-t"
      >
        {tags.map((tag) => (
          <label key={tag.id} className="flex min-h-11 cursor-pointer items-center gap-3 border-b text-sm">
            <RadioGroupItem value={tag.id} />
            <span className={cn("min-w-0 flex-1 truncate", tag.id === keep ? "font-medium" : "text-muted-foreground")}>
              {tag.name}
            </span>
            <span className="text-muted-foreground tabular-nums">{tag.uses}</span>
          </label>
        ))}
      </RadioGroup>
      <Button className="mt-4 w-full" onClick={onMerge}>
        <MergeIcon data-icon="inline-start" />
        Merge into one, used {total} times
      </Button>
    </div>
  )
}

/** Nothing in hand: pairs that seem to mean the same. */
export function Alike({ groups, onMerge }: { groups: Tag[][]; onMerge: (group: Tag[]) => void }) {
  if (groups.length === 0)
    return (
      <p className="flex items-center gap-2 border-t pt-4 text-sm text-muted-foreground">
        <CheckIcon aria-hidden className="size-4 text-success" />
        No two tags mean the same.
      </p>
    )
  return (
    <ul className="border-t text-sm">
      {groups.map((group) => (
        <li key={group[0].id} className="flex min-h-14 items-center justify-between gap-3 border-b py-2">
          <span className="min-w-0">
            <span className="block font-medium">{group[0].name}</span>
            <span className="text-muted-foreground">
              {group.slice(1).map((tag) => tag.name).join(", ")}
            </span>
          </span>
          <Button variant="outline" onClick={() => onMerge(group)} aria-label={`Merge ${group.map((tag) => tag.name).join(" and ")}`}>
            Merge
          </Button>
        </li>
      ))}
    </ul>
  )
}
