"use client"

import * as React from "react"
import { samplePhoto } from "@/lib/sample-photos"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control"
import { Slider } from "@/components/ui/slider"
import { money, payments, profitOf, receipts, shelves, things, type Answers } from "./data"

type PageProps = { answers: Answers; onAnswers: (answers: Answers) => void }

function Choice({ label, options, value, onValue }: { label: string; options: string[]; value?: string; onValue: (value: string) => void }) {
  return (
    <SegmentedControl fullWidth aria-label={label} value={value ?? ""} onValueChange={(next) => onValue(next as string)}>
      {options.map((option) => (
        <SegmentedControlItem key={option} value={option}>{option}</SegmentedControlItem>
      ))}
    </SegmentedControl>
  )
}

export function BankPage({ answers, onAnswers }: PageProps) {
  return (
    <ul className="divide-y border-y text-sm">
      {payments.map((payment) => (
        <li key={payment.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4">
          <span className="min-w-36 flex-1 leading-tight">
            <span className="block text-base font-medium">{payment.who}</span>
            <span className="text-muted-foreground">{payment.when}</span>
          </span>
          <span className={payment.amount > 0 ? "w-20 text-right font-medium text-success tabular-nums" : "w-20 text-right font-medium tabular-nums"}>{money(payment.amount)}</span>
          <span className="max-sm:w-full sm:w-52">
            <Choice label={payment.who} options={payment.fits} value={answers.payments[payment.id]} onValue={(value) => onAnswers({ ...answers, payments: { ...answers.payments, [payment.id]: value } })} />
          </span>
        </li>
      ))}
    </ul>
  )
}

export function ReceiptsPage({ answers, onAnswers }: PageProps) {
  return (
    <ul className="grid gap-4 text-sm lg:grid-cols-3">
      {receipts.map((receipt) => (
        <li key={receipt.id} className="flex flex-col overflow-hidden rounded-xl bg-card shadow-raised ring-1 ring-foreground/10">
          <img src={samplePhoto(receipt.photo)} alt={receipt.alt} className="aspect-video w-full object-cover lg:aspect-4/3" />
          <div className="flex flex-1 flex-col p-4">
            <p className="flex justify-between gap-3 text-base font-medium">
              {receipt.name}
              <span className="tabular-nums">{money(receipt.amount)}</span>
            </p>
            <p className="text-muted-foreground">{receipt.when}</p>
            <div role="radiogroup" aria-label={receipt.name} className="mt-auto grid gap-1 pt-3">
              {shelves.map((shelf) => (
                <button
                  key={shelf}
                  type="button"
                  role="radio"
                  aria-checked={answers.receipts[receipt.id] === shelf}
                  onClick={() => onAnswers({ ...answers, receipts: { ...answers.receipts, [receipt.id]: shelf } })}
                  className="h-9 rounded-lg border px-3 text-left font-medium outline-none hover:bg-foreground/5 focus-visible:ring-3 focus-visible:ring-ring/50 aria-checked:border-primary aria-checked:bg-primary aria-checked:text-primary-foreground"
                >
                  {shelf}
                </button>
              ))}
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function ThingsPage({ answers, onAnswers }: PageProps) {
  return (
    <ul className="divide-y border-y text-sm">
      {things.map((thing) => {
        const answer = answers.things[thing.id]
        const now = answer === "Gone" ? 0 : thing.value - thing.lost
        return (
          <li key={thing.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4">
            <span className="min-w-36 flex-1 leading-tight">
              <span className="block text-base font-medium">{thing.name}</span>
              <span className="text-muted-foreground">Bought in {thing.bought}</span>
            </span>
            <span className="tabular-nums">
              <span className="text-muted-foreground">{money(thing.value)} to</span> <span className="font-medium">{money(now)}</span>
            </span>
            <span className="max-sm:w-full sm:w-40">
              <Choice label={thing.name} options={["Still here", "Gone"]} value={answer} onValue={(value) => onAnswers({ ...answers, things: { ...answers.things, [thing.id]: value } })} />
            </span>
          </li>
        )
      })}
    </ul>
  )
}

export function TaxPage({ answers, onAnswers }: PageProps) {
  const profit = profitOf(answers)
  const aside = Math.round((profit * answers.tax) / 100)
  return (
    <div>
      <div className="grid gap-px border bg-border sm:grid-cols-2">
        <p className="bg-background p-5 text-sm text-muted-foreground">
          For tax
          <span className="mt-1 block font-heading text-4xl font-semibold tracking-tight text-foreground tabular-nums sm:text-5xl">{money(aside)}</span>
        </p>
        <p className="bg-background p-5 text-sm text-muted-foreground">
          Yours
          <span className="mt-1 block font-heading text-4xl font-semibold tracking-tight text-foreground tabular-nums sm:text-5xl">{money(profit - aside)}</span>
        </p>
      </div>
      <div aria-hidden className="mt-px flex h-10">
        <span className="bg-brand" style={{ width: `${answers.tax}%` }} />
        <span className="flex-1 bg-foreground/15" />
      </div>
      <div className="mt-8 flex items-center gap-4 text-sm">
        <Slider aria-label="Share for tax" min={10} max={45} value={answers.tax} onValueChange={(value) => onAnswers({ ...answers, tax: Array.isArray(value) ? value[0] : value })} />
        <span className="w-12 text-right text-lg font-semibold tabular-nums">{answers.tax}%</span>
      </div>
      <Button size="lg" variant={answers.taxSeen ? "outline" : "default"} className="mt-6" onClick={() => onAnswers({ ...answers, taxSeen: true })}>
        {answers.taxSeen ? "Noted" : `Put ${answers.tax}% aside`}
      </Button>
    </div>
  )
}

export function SignPage({ answers, onAnswers }: PageProps) {
  const [name, setName] = React.useState("")
  const profit = profitOf(answers)
  const lines: [string, string][] = [
    ["Payments that were private or lent", `${Object.values(answers.payments).filter((value) => value === "Private" || value === "Loan").length}`],
    ["Receipts sorted", `${Object.keys(answers.receipts).length}`],
    ["Put aside for tax", money(Math.round((profit * answers.tax) / 100))],
  ]
  return (
    <div className="max-w-xl">
      <p className="text-sm text-muted-foreground">Profit in 2026</p>
      <p className="font-heading text-6xl font-semibold tracking-tight tabular-nums sm:text-7xl">{money(profit)}</p>
      <dl className="mt-6 divide-y border-y text-sm">
        {lines.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 py-3">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="font-medium tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      {answers.signed ? (
        <p role="status" className="mt-6 text-lg font-medium text-success">Closed by {answers.signed}. See you in a year.</p>
      ) : (
        <form
          className="mt-6 flex gap-2"
          onSubmit={(event) => {
            event.preventDefault()
            if (name.trim()) onAnswers({ ...answers, signed: name.trim() })
          }}
        >
          <Input size="lg" aria-label="Your full name" placeholder="Your full name" value={name} onChange={(event) => setName(event.target.value)} />
          <Button type="submit" size="lg" disabled={!name.trim()}>Close the year</Button>
        </form>
      )}
    </div>
  )
}
