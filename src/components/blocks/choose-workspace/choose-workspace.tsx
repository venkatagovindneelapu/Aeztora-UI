"use client"

import * as React from "react"
import { KeyRoundIcon, PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Tray,
  TrayFooter,
  TrayHeader,
  TraySheet,
  TrayTitle,
} from "@/components/ui/tray"

import { CreateForm } from "./create-form"
import {
  account,
  initialInvitations,
  initialWorkspaces,
  openWorkspace,
  type Invitation,
  type Workspace,
} from "./data"
import { Invitations } from "./invitations"
import { JoinForm } from "./join-form"
import { Logo } from "./logo"
import { WorkspaceList } from "./workspace-list"

export function ChooseWorkspace() {
  const headingRef = React.useRef<HTMLHeadingElement>(null)
  const trayRef = React.useRef<HTMLDivElement>(null)
  const [workspaces, setWorkspaces] = React.useState(initialWorkspaces)
  const [invitations, setInvitations] = React.useState(initialInvitations)
  const [view, setView] = React.useState<"list" | "create" | "join">("list")
  const [newName, setNewName] = React.useState("")
  const [opening, setOpening] = React.useState<string>()
  const [opened, setOpened] = React.useState<Workspace>()

  /** The control that was used is gone, so give the keyboard a new place. */
  const focusSoon = (find: () => HTMLElement | null | undefined) =>
    requestAnimationFrame(() => find()?.focus({ preventScroll: true }))

  const focusFirstRow = () =>
    focusSoon(() => trayRef.current?.querySelector<HTMLElement>("[data-row]"))

  async function open(workspace: Workspace) {
    setOpening(workspace.id)
    await openWorkspace()
    setOpening(undefined)
    setOpened(workspace)
    focusSoon(() => headingRef.current)
  }

  function showList() {
    setView("list")
    focusFirstRow()
  }

  function add(workspace: Workspace) {
    setWorkspaces((now) => [
      workspace,
      ...now.filter(({ id }) => id !== workspace.id),
    ])
    showList()
  }

  function answer(invitation: Invitation, joined: boolean) {
    setInvitations((now) => now.filter(({ id }) => id !== invitation.id))
    if (!joined) focusFirstRow()
    else
      add({
        id: invitation.id,
        name: invitation.name,
        people: invitation.people + 1,
        opened: "joined just now",
      })
  }

  function startCreating(name = "") {
    setNewName(name)
    setView("create")
  }

  return (
    <div className="min-h-svh w-full bg-background text-foreground">
      <div className="mx-auto grid max-w-5xl gap-x-16 gap-y-8 px-4 py-6 sm:px-6 lg:grid-cols-[2fr_3fr] lg:pt-[max(1.5rem,14svh)]">
        <header className="lg:pt-1">
          <span className="flex items-center gap-2.5 font-medium">
            <Logo />
            Signpost
          </span>
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="mt-8 text-2xl font-semibold tracking-tight text-balance outline-none lg:mt-10"
          >
            {opened ? `You're in ${opened.name}` : `Where to, ${account.name}?`}
          </h1>
          <p className="mt-2 text-sm text-pretty text-muted-foreground">
            {opened
              ? "Your app would open here."
              : "Pick a workspace. You can switch at any time from the menu in the corner."}
          </p>
          {opened ? (
            <Button
              variant="outline"
              className="mt-5"
              onClick={() => {
                setOpened(undefined)
                focusFirstRow()
              }}
            >
              Pick another
            </Button>
          ) : (
            <p className="mt-5 text-sm text-muted-foreground lg:mt-8 lg:border-t lg:pt-5">
              Signed in as{" "}
              <span className="text-foreground">{account.email}</span>
              <br />
              <a
                href="#"
                className="rounded-sm font-medium text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                Use another account
              </a>
            </p>
          )}
        </header>

        {opened ? null : (
          <Tray ref={trayRef} className="self-start">
            {view === "list" ? (
              <>
                <WorkspaceList
                  workspaces={workspaces}
                  opening={opening}
                  onOpen={open}
                  onCancel={(id) =>
                    setWorkspaces((now) => now.filter((one) => one.id !== id))
                  }
                  onCreate={startCreating}
                />
                <Invitations
                  invitations={invitations}
                  disabled={Boolean(opening)}
                  onAnswer={answer}
                />
                <TrayFooter className="gap-1 px-1 text-foreground">
                  <Button
                    variant="ghost"
                    disabled={Boolean(opening)}
                    className="hover:bg-foreground/5 dark:hover:bg-foreground/5"
                    onClick={() => startCreating()}
                  >
                    <PlusIcon data-icon="inline-start" />
                    New workspace
                  </Button>
                  <Button
                    variant="ghost"
                    disabled={Boolean(opening)}
                    className="hover:bg-foreground/5 dark:hover:bg-foreground/5"
                    onClick={() => setView("join")}
                  >
                    <KeyRoundIcon data-icon="inline-start" />
                    Join with a code
                  </Button>
                </TrayFooter>
              </>
            ) : (
              <>
                <TrayHeader>
                  <TrayTitle>
                    {view === "create" ? "New workspace" : "Join a workspace"}
                  </TrayTitle>
                </TrayHeader>
                <TraySheet className="p-4 sm:p-5">
                  {view === "create" ? (
                    <CreateForm
                      startWith={newName}
                      taken={workspaces.map(({ name }) => name.toLowerCase())}
                      onCreated={(workspace) => {
                        add(workspace)
                        open(workspace)
                      }}
                      onBack={showList}
                    />
                  ) : (
                    <JoinForm onAsked={add} onBack={showList} />
                  )}
                </TraySheet>
              </>
            )}
          </Tray>
        )}
      </div>
    </div>
  )
}
