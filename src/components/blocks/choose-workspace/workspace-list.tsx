"use client"

import * as React from "react"
import { ChevronRightIcon, SearchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Spinner } from "@/components/ui/spinner"
import { TraySheet } from "@/components/ui/tray"

import { people, type Workspace } from "./data"
import { WorkspaceLabel } from "./workspace-row"

export function WorkspaceList({
  workspaces,
  opening,
  onOpen,
  onCancel,
  onCreate,
}: {
  workspaces: Workspace[]
  /** The one that was picked, while it loads. */
  opening?: string
  onOpen: (workspace: Workspace) => void
  onCancel: (id: string) => void
  onCreate: (name: string) => void
}) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const [search, setSearch] = React.useState("")
  const found = workspaces.filter(({ name }) =>
    name.toLowerCase().includes(search.trim().toLowerCase())
  )

  /** Up and down walk through the field and the rows, so a keyboard needs few presses. */
  function walk(event: React.KeyboardEvent) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return
    const stops = [
      ...rootRef.current!.querySelectorAll<HTMLElement>("input, [data-row]"),
    ]
    const now = stops.indexOf(document.activeElement as HTMLElement)
    if (now < 0) return
    event.preventDefault()
    stops[now + (event.key === "ArrowDown" ? 1 : -1)]?.focus()
  }

  return (
    <div ref={rootRef} onKeyDown={walk} className="grid gap-1">
      {/* Worth having from about five workspaces. */}
      {workspaces.length >= 5 ? (
        <InputGroup className="border-transparent bg-transparent shadow-none dark:bg-transparent">
          <InputGroupAddon className="pl-3">
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput
            type="search"
            aria-label="Find a workspace"
            placeholder="Find a workspace"
            className="[&::-webkit-search-cancel-button]:hidden"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && found.length === 1 && !opening)
                onOpen(found[0])
            }}
          />
        </InputGroup>
      ) : null}

      <TraySheet className="p-1">
        {found.length ? (
          <ul>
            {found.map((workspace) => (
              <li key={workspace.id}>
                {workspace.waiting ? (
                  <div className="flex items-center gap-3 p-2">
                    <WorkspaceLabel
                      name={workspace.name}
                      note={workspace.opened}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-label={`Cancel request to ${workspace.name}`}
                      onClick={() => onCancel(workspace.id)}
                    >
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <button
                    type="button"
                    data-row
                    disabled={Boolean(opening)}
                    aria-busy={opening === workspace.id || undefined}
                    onClick={() => onOpen(workspace)}
                    className="group/row flex w-full items-center gap-3 rounded-md p-2 transition-colors outline-none enabled:hover:bg-muted focus-visible:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 disabled:not-aria-busy:opacity-50"
                  >
                    <WorkspaceLabel
                      name={workspace.name}
                      note={`${people(workspace.people)}, ${workspace.opened}`}
                    />
                    {opening === workspace.id ? (
                      <span className="flex items-center gap-2 pr-1 text-muted-foreground">
                        <span className="max-sm:sr-only">Opening</span>
                        <Spinner aria-hidden />
                      </span>
                    ) : (
                      <ChevronRightIcon className="mr-1 size-4 text-muted-foreground transition-transform group-enabled/row:group-hover/row:translate-x-0.5 motion-reduce:transition-none" />
                    )}
                  </button>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center gap-3 px-4 py-8 text-center">
            <p className="max-w-full break-words text-muted-foreground">
              You have no workspace called “{search.trim()}”.
            </p>
            <Button variant="outline" onClick={() => onCreate(search.trim())}>
              Create it
            </Button>
          </div>
        )}
      </TraySheet>
    </div>
  )
}
