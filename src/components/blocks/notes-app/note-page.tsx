"use client"

import * as React from "react"
import {
  ArrowLeftIcon,
  BoldIcon,
  CodeIcon,
  HeadingIcon,
  ItalicIcon,
  ListIcon,
  ListTodoIcon,
  PinIcon,
  QuoteIcon,
  Trash2Icon,
  type LucideIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { Toggle } from "@/components/ui/toggle"

import type { Note } from "./data"
import { applyMark, tick, wordsIn, type Mark } from "./model"
import { NoteText } from "./note-text"
import { TagPicker } from "./tag-picker"

const tools: ({ mark: Mark; label: string; Icon: LucideIcon; key?: string } | null)[] = [
  { mark: "heading", label: "Heading", Icon: HeadingIcon },
  { mark: "bold", label: "Bold", Icon: BoldIcon, key: "b" },
  { mark: "italic", label: "Italic", Icon: ItalicIcon, key: "i" },
  { mark: "code", label: "Code", Icon: CodeIcon, key: "e" },
  null,
  { mark: "list", label: "List", Icon: ListIcon },
  { mark: "tasks", label: "Task list", Icon: ListTodoIcon },
  { mark: "quote", label: "Quote", Icon: QuoteIcon },
]

/** One note: a bar with the tools, then the page. The tools also work while you read, and open the editor. */
export function NotePage({
  note,
  tags,
  writing,
  onWritingChange,
  onChange,
  onDelete,
  onBack,
}: {
  note: Note
  tags: string[]
  /** The editor is open. Otherwise the note is laid out to read. */
  writing: boolean
  onWritingChange: (writing: boolean) => void
  onChange: (part: Partial<Note>) => void
  onDelete: () => void
  onBack: () => void
}) {
  const empty = !note.title && !note.body
  const box = React.useRef<HTMLTextAreaElement>(null)
  /** Where the selection goes after the text has changed. */
  const place = React.useRef<[number, number]>(undefined)

  React.useLayoutEffect(() => {
    if (!place.current || !box.current) return
    box.current.focus({ preventScroll: true })
    box.current.setSelectionRange(...place.current)
    place.current = undefined
  })

  function use(mark: Mark) {
    const field = box.current
    const from = field?.selectionStart ?? note.body.length
    const to = field?.selectionEnd ?? note.body.length
    // From the reading view a tool starts on a new line at the end.
    const body = field || !note.body ? note.body : `${note.body}\n\n`
    const next = applyMark(body, field ? from : body.length, field ? to : body.length, mark)
    place.current = [next.start, next.end]
    onWritingChange(true)
    onChange({ body: next.body })
  }

  return (
    <article className="flex min-h-0 min-w-0 flex-1 flex-col">
      <div className="flex h-12 shrink-0 items-center gap-1 border-b px-2 sm:px-3">
        <Button variant="ghost" size="icon" aria-label="Back to all notes" onClick={onBack} className="md:hidden">
          <ArrowLeftIcon />
        </Button>
        <div role="toolbar" aria-label="Text tools" className="no-scrollbar flex min-w-0 items-center gap-0.5 overflow-x-auto">
          {tools.map((tool, i) =>
            tool ? (
              <Button
                key={tool.mark}
                variant="ghost"
                size="icon-sm"
                aria-label={tool.label}
                title={tool.key ? `${tool.label} (Ctrl ${tool.key.toUpperCase()})` : tool.label}
                // Keeps the selection in the text while the button is pressed.
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => use(tool.mark)}
              >
                <tool.Icon />
              </Button>
            ) : (
              <Separator key={i} orientation="vertical" className="mx-1 data-vertical:h-4 data-vertical:self-center" />
            )
          )}
        </div>
        <div className="ml-auto flex shrink-0 items-center gap-1 pl-1">
          <Toggle
            size="icon-sm"
            aria-label="Keep this note on top"
            pressed={Boolean(note.pinned)}
            onPressedChange={(pinned) => onChange({ pinned })}
            className="max-sm:hidden"
          >
            <PinIcon />
          </Toggle>
          <Button variant="ghost" size="icon-sm" aria-label="Delete this note" onClick={onDelete}>
            <Trash2Icon />
          </Button>
          <SegmentedControl
            size="sm"
            aria-label="Read or write"
            value={writing ? "write" : "read"}
            onValueChange={(value) => {
              // Starts at the end of the text, where people go on writing.
              if (value === "write") place.current = [note.body.length, note.body.length]
              onWritingChange(value === "write")
            }}
            className="ml-1"
          >
            <SegmentedControlItem value="read">Read</SegmentedControlItem>
            <SegmentedControlItem value="write">Write</SegmentedControlItem>
          </SegmentedControl>
        </div>
      </div>

      <div className="relative min-h-0 flex-1 overflow-y-auto motion-safe:scroll-smooth">
        <div className="mx-auto flex min-h-full w-full max-w-2xl flex-col px-5 pt-8 pb-16 sm:px-8 sm:pt-12">
          <p className="mb-3 text-xs text-muted-foreground tabular-nums">
            {note.edited}, {wordsIn(note.body)} words
          </p>
          <Textarea
            aria-label="Title"
            placeholder="Untitled"
            rows={1}
            autoFocus={empty}
            value={note.title}
            onChange={(event) => onChange({ title: event.target.value.replaceAll("\n", " ") })}
            onKeyDown={(event) => {
              if (event.key !== "Enter") return
              event.preventDefault()
              if (box.current) return box.current.focus()
              place.current = [0, 0]
              onWritingChange(true)
            }}
            className="min-h-0 resize-none rounded-md border-0 bg-transparent p-0 text-3xl leading-tight font-semibold tracking-tight text-balance shadow-none focus-visible:ring-0 sm:text-4xl dark:bg-transparent pointer-coarse:text-3xl"
          />
          <div className="mt-4 mb-7 border-b pb-4">
            <TagPicker tags={tags} chosen={note.tags} onChange={(next) => onChange({ tags: next })} />
          </div>
          {writing ? (
            <Textarea
              ref={box}
              aria-label="Text of the note"
              placeholder="Write here. Start a line with ## for a heading or - [ ] for a task."
              value={note.body}
              onChange={(event) => onChange({ body: event.target.value })}
              onKeyDown={(event) => {
                if (!(event.metaKey || event.ctrlKey)) return
                const tool = tools.find((item) => item?.key === event.key.toLowerCase())
                if (!tool) return
                event.preventDefault()
                use(tool.mark)
              }}
              className="min-h-80 flex-1 resize-none rounded-none border-0 bg-transparent p-0 font-mono text-[0.8125rem] leading-6 shadow-none focus-visible:ring-0 dark:bg-transparent"
            />
          ) : (
            <NoteText body={note.body} onTick={(line) => onChange({ body: tick(note.body, line) })} />
          )}
        </div>
      </div>
    </article>
  )
}
