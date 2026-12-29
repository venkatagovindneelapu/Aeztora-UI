"use client"

import { firstOf, inWords, type Setting } from "./data"

/** All settings like the index at the back of a book, with the value where the page number would be. */
export function IndexList({ settings, onOpen }: { settings: Setting[]; onOpen: (setting: Setting) => void }) {
  const letters = [...new Set(settings.map(firstOf))]
  return (
    <div className="gap-x-12 sm:columns-2 lg:columns-3">
      {letters.map((letter) => (
        <section key={letter} aria-label={letter} className="mb-6 grid break-inside-avoid grid-cols-[2.25rem_minmax(0,1fr)]">
          <h2 className="font-heading text-2xl leading-8 font-semibold">{letter}</h2>
          <ul>
            {settings
              .filter((setting) => firstOf(setting) === letter)
              .map((setting) => (
                <li key={setting.id}>
                  <button
                    type="button"
                    onClick={() => onOpen(setting)}
                    className="group flex min-h-8 w-full items-baseline gap-2 py-1 text-left text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <span className="underline-offset-4 group-hover:underline">{setting.name}</span>
                    <span aria-hidden className="min-w-4 flex-1 border-b border-dotted border-muted-foreground/50" />
                    <span className="shrink-0 text-muted-foreground">{inWords(setting)}</span>
                  </button>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
