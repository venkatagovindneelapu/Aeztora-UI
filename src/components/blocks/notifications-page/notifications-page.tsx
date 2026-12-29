"use client"

import * as React from "react"
import { CheckCheckIcon } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { Pattern } from "@/components/ui/pattern"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Switch } from "@/components/ui/switch"
import { createToastManager, Toaster } from "@/components/ui/toast"
import { Tray, TrayAction, TrayDescription, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray"

import { AskDeck } from "./ask-deck"
import { firstAsks, firstNotices, kinds, tabs, type Ask, type Kind, type Notice, type Tab } from "./data"
import { NoticeRow } from "./notice-row"

const notes = createToastManager()

function undoable(title: string, undo: () => void) {
  const id = notes.add({
    title,
    actionProps: {
      children: "Undo",
      onClick: () => {
        undo()
        notes.close(id)
      },
    },
  })
}

export function NotificationsPage() {
  const still = useReducedMotion()
  const [notices, setNotices] = React.useState(firstNotices)
  const [asks, setAsks] = React.useState(firstAsks)
  const [tab, setTab] = React.useState<Tab>("all")
  const [quiet, setQuiet] = React.useState<Kind[]>([])

  const heard = notices.filter((notice) => !quiet.includes(notice.kind))
  const shown = heard.filter(tabs.find((item) => item.id === tab)!.test)
  const unread = heard.filter((notice) => notice.unread).length
  const days = [...new Set(shown.map((notice) => notice.day))]

  const setUnread = (test: (notice: Notice) => boolean, value: boolean) =>
    setNotices((all) => all.map((notice) => (test(notice) ? { ...notice, unread: value } : notice)))

  function readAll(test: (notice: Notice) => boolean) {
    const before = notices
    setUnread(test, false)
    undoable("Marked as read", () => setNotices(before))
  }

  function archive(notice: Notice) {
    const before = notices
    setNotices(notices.filter((item) => item.id !== notice.id))
    undoable("Archived", () => setNotices(before))
  }

  function answer(ask: Ask, yes: boolean) {
    setAsks((all) => all.filter((item) => item.id !== ask.id))
    undoable(`Told ${ask.who.split(" ")[0]} ${yes ? "yes" : "no"}`, () => setAsks((all) => [ask, ...all]))
  }

  return (
    <div className="min-h-svh w-full bg-background text-foreground">
      <div className="mx-auto grid max-w-6xl items-start gap-x-10 px-3 pb-20 sm:px-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <header className="relative isolate px-1 pt-8 pb-6 sm:pt-12 lg:col-span-2">
          <Pattern variant="dots" size={16} fade="edges" className="-z-10 text-foreground/25 max-lg:hidden" />
          <p className="font-mono text-[0.6875rem] tracking-widest text-muted-foreground uppercase">
            The Quince Orchard, opens in 9 days
          </p>
          <h1 className="mt-3 flex flex-wrap items-baseline gap-x-3 text-4xl font-semibold tracking-tight sm:text-6xl">
            <NumberTicker value={unread} />
            {unread === 1 ? "new thing" : "new things"}
          </h1>
        </header>

        <aside className="gap-4 max-lg:contents lg:sticky lg:top-6 lg:order-last lg:grid">
          <AskDeck asks={asks} onAnswer={answer} />
          <Tray className="max-lg:order-last max-lg:mt-4">
            <TrayHeader>
              <TrayTitle>Tell me about</TrayTitle>
            </TrayHeader>
            <TraySheet className="divide-y py-0">
              {kinds.map((kind) => (
                <label key={kind.id} className="flex cursor-pointer items-center justify-between gap-4 py-2.5">
                  <span>
                    <span className="block font-medium">{kind.label}</span>
                    <span className="text-xs text-muted-foreground">{kind.note}</span>
                  </span>
                  <Switch
                    checked={!quiet.includes(kind.id)}
                    onCheckedChange={(on) =>
                      setQuiet(on ? quiet.filter((other) => other !== kind.id) : [...quiet, kind.id])
                    }
                  />
                </label>
              ))}
            </TraySheet>
          </Tray>
        </aside>

        <main className="min-w-0 max-lg:mt-4">
          <div className="sticky top-0 z-20 -mx-1 mb-3 flex items-center justify-between gap-2 bg-background px-1 py-2">
            <SegmentedControl aria-label="Show" value={tab} onValueChange={(value) => setTab(value as Tab)}>
              {tabs.map((item) => (
                <SegmentedControlItem key={item.id} value={item.id} className="max-sm:px-2">
                  {item.label}
                  <span className="text-xs text-muted-foreground tabular-nums">{heard.filter(item.test).length}</span>
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
            <Button
              variant="ghost"
              aria-label="Mark all read"
              disabled={!unread}
              onClick={() => readAll(() => true)}
              className="max-sm:w-8 max-sm:px-0"
            >
              <CheckCheckIcon />
              <span className="max-sm:hidden">Mark all read</span>
            </Button>
          </div>

          <div className="grid gap-4">
            {days.map((day) => {
              const items = shown.filter((notice) => notice.day === day)
              const fresh = items.filter((notice) => notice.unread).length
              return (
                <Tray key={day}>
                  <TrayHeader>
                    <TrayTitle>{day}</TrayTitle>
                    <TrayDescription className="tabular-nums">{fresh ? `${fresh} new` : items.length}</TrayDescription>
                    {fresh ? (
                      <TrayAction>
                        <Button variant="ghost" size="sm" onClick={() => readAll((notice) => notice.day === day)}>
                          Mark read
                        </Button>
                      </TrayAction>
                    ) : null}
                  </TrayHeader>
                  <TraySheet className="overflow-hidden p-0">
                    <ul className="-mb-px">
                      <AnimatePresence initial={false}>
                        {items.map((notice) => (
                          <motion.li
                            key={notice.id}
                            exit={still ? { opacity: 0 } : { opacity: 0, height: 0 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            className="overflow-hidden border-b"
                          >
                            <NoticeRow
                              notice={notice}
                              onRead={(value) => setUnread((item) => item.id === notice.id, value)}
                              onArchive={() => archive(notice)}
                            />
                          </motion.li>
                        ))}
                      </AnimatePresence>
                    </ul>
                  </TraySheet>
                </Tray>
              )
            })}
            {days.length ? null : (
              <div className="rounded-xl border border-dashed border-input px-6 py-20 text-center">
                <p className="text-lg font-semibold tracking-tight">You are all caught up</p>
                <p className="mt-1 text-sm text-muted-foreground">Go and watch the rehearsal.</p>
                {tab === "all" ? null : (
                  <Button variant="outline" size="sm" className="mt-4" onClick={() => setTab("all")}>
                    Show everything
                  </Button>
                )}
              </div>
            )}
          </div>
          {quiet.length ? (
            <p className="mt-3 px-3 text-xs text-muted-foreground" role="status">
              {notices.length - heard.length} kept quiet by your settings
            </p>
          ) : null}
        </main>
      </div>
      <Toaster toastManager={notes} />
    </div>
  )
}
