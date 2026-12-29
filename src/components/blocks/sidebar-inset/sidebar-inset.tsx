"use client"

import * as React from "react"

import { SidebarInset as Sheet, SidebarProvider } from "@/components/ui/sidebar"
import { AccountsSidebar } from "./accounts-sidebar"
import { BalanceChart } from "./balance-chart"
import {
  firstAccounts,
  firstPayments,
  history,
  looks,
  money,
  today,
} from "./data"
import { MoveMoney, type Move } from "./move-money"
import { PaymentList } from "./payment-list"
import { SheetHeader } from "./sheet-header"

export function SidebarInset() {
  const [accounts, setAccounts] = React.useState(firstAccounts)
  const [payments, setPayments] = React.useState(firstPayments)
  const [view, setView] = React.useState("everyday")

  const account = accounts.find((item) => item.id === view)
  const look = looks.find((item) => item.id === view)
  const total = accounts.reduce((sum, item) => sum + item.balance, 0)

  const shown = payments.filter((payment) =>
    account ? payment.account === account.id : look ? look.match(payment) : true
  )
  const balance = account?.balance ?? total
  const days = history(balance, shown)
  const change = balance - days[0]

  const move = ({ from, to, amount }: Move) => {
    const name = (id: string) => accounts.find((item) => item.id === id)?.name ?? ""
    const base = { day: today, note: "Moved by you", kind: "move" as const }
    setAccounts((all) =>
      all.map((item) =>
        item.id === from
          ? { ...item, balance: item.balance - amount }
          : item.id === to
            ? { ...item, balance: item.balance + amount }
            : item
      )
    )
    setPayments((all) => [
      { ...base, id: all.length + 1, account: from, who: name(to), amount: -amount },
      { ...base, id: all.length + 2, account: to, who: name(from), amount },
      ...all,
    ])
  }

  return (
    <SidebarProvider>
      <AccountsSidebar
        accounts={accounts}
        total={total}
        view={view}
        onView={setView}
        missing={payments.filter((payment) => payment.receipt === "missing").length}
      />
      {/* The sheet keeps its own scroll, so all four corners stay in view. */}
      <Sheet className="@container min-w-0 md:h-[calc(100svh-1rem)] md:overflow-hidden md:shadow-raised! md:ring-1 md:ring-foreground/10 md:dark:bg-card">
        <SheetHeader title={account?.name ?? look?.label ?? "All accounts"}>
          <MoveMoney accounts={accounts} from={account?.id} onMove={move} />
        </SheetHeader>
        <div className="min-h-0 flex-1 md:overflow-y-auto">
          <div className="mx-auto w-full max-w-4xl px-4 pb-10 @2xl:px-8">
            {!look && (
              <section
                aria-label="Balance"
                className="grid gap-x-10 gap-y-4 py-6 @2xl:grid-cols-[auto_minmax(0,1fr)] @2xl:items-end @2xl:py-8"
              >
                <div>
                  <p className="text-sm text-muted-foreground">
                    {account ? `Balance, ending ${account.digits}` : "In all four accounts"}
                  </p>
                  <p className="mt-1 text-3xl font-semibold tracking-tight">
                    {money(balance)}
                  </p>
                  <p className="mt-1.5 text-sm text-muted-foreground">
                    {change === 0
                      ? "No change this month"
                      : `${money(Math.abs(change))} ${change > 0 ? "more" : "less"} than on 1 December`}
                  </p>
                </div>
                <BalanceChart days={days} />
              </section>
            )}
            <PaymentList
              key={view}
              payments={shown}
              accounts={account ? undefined : accounts}
              flush={Boolean(look)}
              onReceipt={(id) =>
                setPayments((all) =>
                  all.map((payment) =>
                    payment.id === id ? { ...payment, receipt: "added" } : payment
                  )
                )
              }
            />
          </div>
        </div>
      </Sheet>
    </SidebarProvider>
  )
}
