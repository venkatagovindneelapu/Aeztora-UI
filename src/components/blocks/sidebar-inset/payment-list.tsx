"use client"

import * as React from "react"
import { CheckIcon, PaperclipIcon, SearchIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { cn } from "@/lib/utils"
import { dayLabel, kinds, money, type Account, type Payment } from "./data"

type PaymentListProps = {
  payments: Payment[]
  /** Given when the list mixes accounts, so each row can say which one. */
  accounts?: Account[]
  flush?: boolean
  onReceipt: (id: number) => void
}

export function PaymentList({ payments, accounts, flush, onReceipt }: PaymentListProps) {
  const [query, setQuery] = React.useState("")
  const words = query.trim().toLowerCase()
  const shown = payments.filter((payment) =>
    `${payment.who} ${payment.note} ${kinds[payment.kind].label} ${payment.amount}`
      .toLowerCase()
      .includes(words)
  )
  const days = [...new Set(shown.map((payment) => payment.day))].sort((a, b) => b - a)

  return (
    <section aria-label="Payments" className={cn(flush && "pt-6")}>
      <div className="flex items-center justify-between gap-4 pb-3">
        <h2 className="text-sm font-medium whitespace-nowrap">
          {shown.length} {shown.length === 1 ? "payment" : "payments"}
          <span className="font-normal text-muted-foreground @max-lg:hidden"> in December</span>
        </h2>
        <InputGroup className="w-44 @2xl:w-60">
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput
            aria-label="Search payments"
            placeholder="Name or amount"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </InputGroup>
      </div>

      {days.map((day) => {
        const rows = shown.filter((payment) => payment.day === day)
        return (
          <section key={day} aria-label={dayLabel(day)} className="border-t">
            <h3 className="pt-3 pb-1 text-xs font-medium text-muted-foreground">
              {dayLabel(day)}
            </h3>
            <ul className="pb-2">
              {rows.map((payment) => (
                <PaymentRow
                  key={payment.id}
                  payment={payment}
                  account={accounts?.find((item) => item.id === payment.account)?.name}
                  onReceipt={() => onReceipt(payment.id)}
                />
              ))}
            </ul>
          </section>
        )
      })}

      {days.length === 0 && (
        <Empty className="border py-12">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              {query ? <SearchIcon /> : <CheckIcon />}
            </EmptyMedia>
            <EmptyTitle>{query ? "No payment matches" : "All done"}</EmptyTitle>
            <EmptyDescription>
              {query
                ? `Nothing in December mentions “${query.trim()}”.`
                : "Every payment here has what it needs."}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </section>
  )
}

function PaymentRow({
  payment,
  account,
  onReceipt,
}: {
  payment: Payment
  account?: string
  onReceipt: () => void
}) {
  const kind = kinds[payment.kind]
  const incoming = payment.amount > 0
  return (
    <li className="flex items-center gap-3 py-2 text-sm">
      <span
        title={kind.label}
        className="flex size-8 shrink-0 items-center justify-center rounded-lg border text-muted-foreground"
      >
        <kind.icon aria-hidden="true" className="size-4" />
        <span className="sr-only">{kind.label}</span>
      </span>
      <span className="grid min-w-0 flex-1">
        <span className="truncate font-medium">{payment.who}</span>
        <span className="truncate text-xs text-muted-foreground">
          {payment.note}
          {account && `, ${account.toLowerCase()} account`}
        </span>
      </span>
      {payment.receipt === "missing" && (
        <Button
          variant="outline"
          size="xs"
          aria-label={`Add a receipt for ${payment.who}`}
          onClick={onReceipt}
          className="@max-xl:size-7 @max-xl:p-0"
        >
          <PaperclipIcon />
          <span className="@max-xl:sr-only">Add receipt</span>
        </Button>
      )}
      {payment.receipt === "added" && (
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <CheckIcon className="size-3.5" />
          <span className="@max-xl:sr-only">Receipt</span>
        </span>
      )}
      <span
        className={cn(
          "w-22 shrink-0 text-right tabular-nums",
          incoming && "font-medium text-success"
        )}
      >
        {incoming ? "+" : ""}
        {money(payment.amount)}
      </span>
    </li>
  )
}
