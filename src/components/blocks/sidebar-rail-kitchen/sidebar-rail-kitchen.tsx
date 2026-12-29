"use client"

import * as React from "react"
import { BookOpenIcon, CarrotIcon, CookingPotIcon, MenuIcon, ReceiptTextIcon, Undo2Icon, UsersRoundIcon } from "lucide-react"
import { AnimatePresence } from "motion/react"

import { Button } from "@/components/ui/button"
import { RailNav, RailNavItem, RailNavSeparator, RailNavSpacer } from "@/components/ui/rail-nav"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { bookings, firstLeft, firstTickets, prep, type Ticket } from "./data"
import { BookingsPage, LeftPage, PrepPage } from "./other-pages"
import { TicketCard } from "./ticket-card"

const titles: Record<string, string> = { tickets: "On the pass", left: "What is left", prep: "Before we open", bookings: "Tonight" }

export function SidebarRailKitchen({ current = "tickets" }: { current?: string }) {
  const [page, setPage] = React.useState(current)
  const [names, setNames] = React.useState(false)
  const [tickets, setTickets] = React.useState(firstTickets)
  const [sent, setSent] = React.useState<Ticket[]>([])
  const [only, setOnly] = React.useState("All")
  const [left, setLeft] = React.useState(firstLeft)
  const [done, setDone] = React.useState(["p1", "p2"])
  const out = Object.keys(left).filter((dish) => !left[dish])

  function send(ticket: Ticket) {
    setTickets(tickets.filter((item) => item.id !== ticket.id))
    setSent([ticket, ...sent])
    setLeft((all) => ticket.lines.reduce((next, line) => ({ ...next, [line.dish]: Math.max(0, next[line.dish] - line.count) }), all))
  }
  function callBack() {
    const [ticket, ...rest] = sent
    setTickets([...tickets, ticket].sort((a, b) => a.id - b.id))
    setSent(rest)
    setLeft((all) => ticket.lines.reduce((next, line) => ({ ...next, [line.dish]: next[line.dish] + line.count }), all))
  }

  return (
    <div className="flex h-svh min-h-160 overflow-hidden bg-background text-foreground">
      <RailNav
        value={page}
        open={names}
        onValueChange={(next) => {
          setPage(next)
          setNames(false)
        }}
        label="Kitchen"
      >
        <RailNavItem icon={names ? <CookingPotIcon /> : <MenuIcon />} aria-expanded={names} aria-label={names ? "Hide the names" : "Show the names"} onClick={() => setNames(!names)}>
          Salt Yard
        </RailNavItem>
        <RailNavSeparator />
        <RailNavItem value="tickets" icon={<ReceiptTextIcon />} count={tickets.length}>On the pass</RailNavItem>
        <RailNavItem value="left" icon={<CookingPotIcon />} count={out.length}>What is left</RailNavItem>
        <RailNavItem value="prep" icon={<CarrotIcon />} count={prep.length - done.length}>Before we open</RailNavItem>
        <RailNavItem value="bookings" icon={<BookOpenIcon />}>Tonight</RailNavItem>
        <RailNavSpacer />
        <RailNavItem icon={<UsersRoundIcon />} onClick={() => setPage("bookings")}>
          {bookings.reduce((sum, booking) => sum + booking.people, 0)} guests booked
        </RailNavItem>
      </RailNav>
      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex min-h-16 shrink-0 flex-wrap items-center gap-x-4 gap-y-2 border-b px-4 py-3 text-sm sm:px-6">
          <h1 className="font-heading text-2xl font-semibold tracking-tight">{titles[page] ?? titles.tickets}</h1>
          {page === "tickets" ? (
            <>
              <p aria-live="polite" className="text-muted-foreground tabular-nums max-lg:hidden">
                {tickets.length} open, {sent.length} sent
              </p>
              <div className="ml-auto flex items-center gap-2 max-sm:w-full max-sm:justify-between">
                <SegmentedControl aria-label="Station" value={only} onValueChange={(next) => setOnly(next as string)}>
                  {["All", "Fire", "Cold", "Sweet"].map((station) => (
                    <SegmentedControlItem key={station} value={station}>{station}</SegmentedControlItem>
                  ))}
                </SegmentedControl>
                <Button variant="outline" disabled={!sent.length} onClick={callBack}>
                  <Undo2Icon />
                  <span className="max-sm:sr-only">Call back</span>
                </Button>
              </div>
            </>
          ) : null}
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
          {page === "left" ? <LeftPage left={left} tickets={tickets} onLeft={(dish, count) => setLeft({ ...left, [dish]: count })} /> : null}
          {page === "prep" ? <PrepPage done={done} onDone={(id) => setDone(done.includes(id) ? done.filter((item) => item !== id) : [...done, id])} /> : null}
          {page === "bookings" ? <BookingsPage /> : null}
          {page === "tickets" ? (
            tickets.length ? (
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                <AnimatePresence mode="popLayout" initial={false}>
                  {tickets.map((ticket) => (
                    <TicketCard key={ticket.id} ticket={ticket} only={only} out={out} onSend={() => send(ticket)} />
                  ))}
                </AnimatePresence>
              </ul>
            ) : (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <p className="font-heading text-4xl font-semibold tracking-tight">Nothing on the pass</p>
                <p className="mt-2 text-sm text-muted-foreground">Drink some water. The next table sits down at half past.</p>
              </div>
            )
          ) : null}
        </div>
      </main>
    </div>
  )
}
