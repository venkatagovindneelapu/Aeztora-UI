"use client"

import * as React from "react"
import { SearchIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"

import { find, firstSettings, inWords } from "./data"
import { IndexList } from "./index-list"
import { Results } from "./results"

const ideas = ["night", "sound", "friends", "text"]

export function SettingsSearch() {
  const field = React.useRef<HTMLInputElement>(null)
  const [settings, setSettings] = React.useState(firstSettings)
  const [query, setQuery] = React.useState("")
  const asked = query.trim().length > 0
  const found = asked ? find(settings, query) : []
  const changed = settings.filter((setting, index) => setting.value !== firstSettings[index].value)

  const open = (text: string) => {
    setQuery(text)
    field.current?.focus()
  }

  // A slash brings you to the field, unless you are typing somewhere.
  React.useEffect(() => {
    const press = (event: KeyboardEvent) => {
      if (event.key !== "/" || (event.target as HTMLElement).matches("input, textarea, select, [contenteditable]")) return
      event.preventDefault()
      field.current?.focus()
    }
    window.addEventListener("keydown", press)
    return () => window.removeEventListener("keydown", press)
  }, [])

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <h1 className="text-sm text-muted-foreground">Settings of Parrot Hour</h1>
      <div className="mt-3 flex items-center gap-3 border-b-2 border-foreground/80 transition-colors focus-within:border-brand sm:gap-4">
        <SearchIcon aria-hidden className="size-6 shrink-0 text-muted-foreground sm:size-8" />
        <input
          ref={field}
          type="text"
          role="searchbox"
          aria-label="Find a setting"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => event.key === "Escape" && setQuery("")}
          placeholder="What do you want to change?"
          autoComplete="off"
          spellCheck={false}
          className="h-16 min-w-0 flex-1 bg-transparent font-heading text-xl font-semibold tracking-tight outline-none placeholder:text-muted-foreground/70 sm:h-20 sm:text-4xl lg:text-5xl"
        />
        {asked ? (
          <Button variant="ghost" size="icon-lg" aria-label="Clear" onClick={() => open("")}>
            <XIcon />
          </Button>
        ) : (
          <Kbd className="max-sm:hidden">/</Kbd>
        )}
      </div>

      <div className="mt-4 flex min-h-8 flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
        <p role="status">
          {asked ? `${found.length} of ${settings.length} settings` : `${settings.length} settings, from A to Z. Try`}
        </p>
        {!asked &&
          ideas.map((idea) => (
            <button
              key={idea}
              type="button"
              onClick={() => open(idea)}
              className="min-h-8 text-foreground underline decoration-muted-foreground/50 underline-offset-4 outline-none hover:decoration-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {idea}
            </button>
          ))}
      </div>

      <div className="mt-8 min-h-96">
        {!asked && <IndexList settings={settings} onOpen={(setting) => open(setting.name)} />}
        {asked && found.length > 0 && (
          <Results
            found={found}
            query={query}
            onChange={(id, value) => setSettings(settings.map((item) => (item.id === id ? { ...item, value } : item)))}
          />
        )}
        {asked && found.length === 0 && (
          <div className="py-10">
            <p className="font-heading text-2xl font-semibold tracking-tight">Nothing is called that</p>
            <p className="mt-1 text-muted-foreground">Try a shorter word, or go back to the whole list.</p>
            <Button variant="outline" className="mt-5" onClick={() => open("")}>
              Show all settings
            </Button>
          </div>
        )}
      </div>

      {changed.length > 0 && (
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-sm">
          <p className="min-w-0 text-muted-foreground">
            <span className="font-medium text-foreground">Changed just now</span>{" "}
            {changed.map((setting) => `${setting.name}: ${inWords(setting).toLowerCase()}`).join(", ")}
          </p>
          <Button variant="outline" onClick={() => setSettings(firstSettings)}>
            Undo all
          </Button>
        </div>
      )}
    </div>
  )
}
