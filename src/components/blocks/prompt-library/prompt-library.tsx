"use client"

import * as React from "react"
import { PlusIcon, SearchXIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { SearchInput } from "@/components/ui/search-input"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { firstValues, tags } from "./data"
import { FillIn } from "./fill-in"
import { PromptDialog } from "./prompt-dialog"
import { PromptRow } from "./prompt-row"
import { usePrompts, type View } from "./use-prompts"

const sorts: Record<View["sort"], string> = { used: "Last used", uses: "Most used", name: "Name" }

export function PromptLibrary() {
  const library = usePrompts()
  const { view, look, shown } = library
  const [openId, setOpenId] = React.useState<string | null>("diagnosis")
  // What you typed into the blanks stays when you open another prompt.
  const [values, setValues] = React.useState(firstValues)
  // "new", or the id of the prompt that is being changed.
  const [editing, setEditing] = React.useState<string | null>(null)
  const edited = library.prompts.find((prompt) => prompt.id === editing)

  return (
    <div className="min-h-svh bg-background">
      <div className="mx-auto flex w-full max-w-4xl flex-col px-4 py-6 sm:px-6 sm:py-10">
        <header className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Prompts</h1>
            <p className="mt-1 text-sm text-muted-foreground">Shared at Harbour Street Vets</p>
          </div>
          <Button onClick={() => setEditing("new")}>
            <PlusIcon data-icon="inline-start" />
            New prompt
          </Button>
        </header>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <SearchInput placeholder="Search prompts" shortcut="/" value={view.query} onValueChange={(query) => look({ query })} className="min-w-48 flex-1" />
          <Select items={sorts} value={view.sort} onValueChange={(sort) => sort && look({ sort })}>
            <SelectTrigger aria-label={`Sort by: ${sorts[view.sort]}`} className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end" alignItemWithTrigger={false}>
              <SelectGroup>
                {Object.entries(sorts).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="-mx-4 mt-2 scrollbar-none overflow-x-auto px-4 py-1 sm:-mx-1 sm:px-1">
          <ToggleGroup required size="sm" spacing={1} aria-label="Which prompts" value={[view.tag]} onValueChange={([tag]) => look({ tag })}>
            {["All", "Starred", ...tags].map((tag) => (
              <ToggleGroupItem key={tag} value={tag}>
                {tag}
                <span className="font-normal text-muted-foreground tabular-nums">{library.count(tag)}</span>
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        {library.removed && (
          <div key={library.removed.id} role="status" className="mt-3 flex items-center gap-2 rounded-lg bg-muted py-1 pr-1 pl-3 text-sm">
            <span className="min-w-0 flex-1 truncate">Deleted “{library.removed.name}”</span>
            <Button autoFocus variant="outline" size="sm" onClick={library.undo}>
              Undo
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label="Close message" onClick={library.forget}>
              <XIcon />
            </Button>
          </div>
        )}

        {shown.length ? (
          <ul aria-label="Prompts" className="mt-4">
            {shown.map((prompt) => (
              <PromptRow
                key={prompt.id}
                prompt={prompt}
                open={prompt.id === openId}
                onToggle={() => setOpenId(prompt.id === openId ? null : prompt.id)}
                onStar={() => library.star(prompt)}
              >
                <FillIn
                  prompt={prompt}
                  values={values[prompt.id] ?? {}}
                  onChange={(next) => setValues({ ...values, [prompt.id]: next })}
                  onUse={() => library.use(prompt)}
                  onEdit={() => setEditing(prompt.id)}
                  onRemove={() => library.remove(prompt)}
                />
              </PromptRow>
            ))}
          </ul>
        ) : (
          <Empty className="mt-4">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <SearchXIcon />
              </EmptyMedia>
              <EmptyTitle>No prompt found</EmptyTitle>
              <EmptyDescription>
                {view.query ? `Nothing has “${view.query}” in its name or text.` : "Nothing is in this group yet."}
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button variant="outline" onClick={() => look({ query: "", tag: "All" })}>
                Show all prompts
              </Button>
            </EmptyContent>
          </Empty>
        )}
      </div>

      <PromptDialog
        open={editing !== null}
        prompt={edited}
        taken={library.prompts.filter((prompt) => prompt.id !== editing).map((prompt) => prompt.name.toLowerCase())}
        onOpenChange={(open) => !open && setEditing(null)}
        onSave={(draft) => {
          setOpenId(library.save(draft, edited?.id))
          setEditing(null)
        }}
      />
    </div>
  )
}
