"use client"

import * as React from "react"

import { days, nextSend, reports, today } from "./data"
import { ReportRow } from "./report-row"

export function ReportSchedule() {
  const [list, setList] = React.useState(reports)
  const [sent, setSent] = React.useState<string[]>([])
  const next = list
    .flatMap((report) => {
      const send = nextSend(report)
      return send ? [{ report, send }] : []
    })
    .toSorted((a, b) => a.send.ahead - b.send.ahead || a.report.time.localeCompare(b.report.time))[0]
  const perWeek = list.reduce((sum, report) => sum + (report.isOn ? report.days.length : 0), 0)

  return (
    <section aria-labelledby="report-schedule-title" className="@container mx-auto w-full max-w-360 px-4 pt-4 pb-10 sm:px-6">
      <div className="overflow-hidden rounded-lg bg-card ring-1 ring-foreground/10">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b px-4 py-3">
          <h2 id="report-schedule-title" className="font-heading font-semibold tracking-tight">Sent by itself</h2>
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {next ? <>Next: <span className="text-foreground">{next.report.name}</span>, {next.send.words.toLowerCase()}. {perWeek} a week.</> : "Nothing is planned."}
          </p>
        </div>

        <div aria-hidden className="hidden grid-cols-[minmax(0,1fr)_19rem_10rem_11.5rem] items-end gap-x-4 px-4 pt-2 text-xs text-muted-foreground @4xl:grid">
          <span>Report</span>
          <span className="grid grid-cols-7 text-center">
            {days.map((day, i) => <span key={day.short} className={i === today.day ? "text-brand" : undefined}>{day.short}</span>)}
          </span>
          <span>Goes to</span>
          <span>Next</span>
        </div>
        <ul>
          {list.map((report) => (
            <ReportRow
              key={report.id}
              report={report}
              isSent={sent.includes(report.id)}
              onChange={(change) => setList((all) => all.map((item) => (item.id === report.id ? { ...item, ...change } : item)))}
              onSend={() => {
                setSent((all) => [...all, report.id])
                setList((all) => all.map((item) => (item.id === report.id ? { ...item, lastSent: "Today, 14:20" } : item)))
              }}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}
