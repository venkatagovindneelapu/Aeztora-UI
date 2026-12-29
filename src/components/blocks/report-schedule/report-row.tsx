"use client"

import { CheckIcon, FileSpreadsheetIcon, FileTextIcon, SendIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { facePhoto } from "@/lib/sample-photos"
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"

import { days, nextSend, today, type Report } from "./data"

/** One report over a week. Every day is a switch, and the time can be changed in place. */
export function ReportRow({ report, isSent, onChange, onSend }: { report: Report; isSent: boolean; onChange: (change: Partial<Report>) => void; onSend: () => void }) {
  const next = nextSend(report)
  const Icon = report.kind === "PDF" ? FileTextIcon : FileSpreadsheetIcon

  return (
    <li className="grid items-center gap-x-4 gap-y-3 border-b px-4 py-3 last:border-b-0 @xl:grid-cols-[minmax(0,1fr)_auto] @4xl:grid-cols-[minmax(0,1fr)_19rem_10rem_11.5rem]">
      <div className="flex min-w-0 items-center gap-3">
        <Switch aria-label={`Send ${report.name}`} checked={report.isOn} onCheckedChange={(isOn) => onChange({ isOn })} />
        <div className="min-w-0">
          <p className={cn("flex items-center gap-1.5 text-sm font-medium transition-colors", !report.isOn && "text-muted-foreground")}>
            <Icon aria-label={report.kind} role="img" className="size-3.5 shrink-0 text-muted-foreground" />
            <span className="truncate">{report.name}</span>
          </p>
          <p className="truncate text-xs text-muted-foreground tabular-nums">Last sent {report.lastSent}</p>
        </div>
      </div>

      <div className={cn("flex items-center gap-2 transition-opacity @xl:order-last @xl:col-span-2 @4xl:order-none @4xl:col-span-1", !report.isOn && "opacity-50")}>
        <div role="group" aria-label={`Days for ${report.name}`} className="grid flex-1 grid-cols-7 gap-1">
          {days.map((day, i) => {
            const isOn = report.days.includes(i)
            return (
              <button
                key={day.short}
                type="button"
                aria-pressed={isOn}
                aria-label={day.long}
                onClick={() => onChange({ days: isOn ? report.days.filter((item) => item !== i) : [...report.days, i].toSorted() })}
                className={cn(
                  "h-8 rounded-sm border text-xs transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  isOn ? "border-brand/40 bg-brand/15 text-foreground hover:bg-brand/25" : "text-muted-foreground hover:border-foreground/30",
                  i === today.day && "underline decoration-brand decoration-2 underline-offset-4"
                )}
              >
                <span className="@4xl:hidden">{day.short[0]}</span>
                {isOn ? <CheckIcon aria-hidden className="mx-auto size-3.5 text-brand @max-4xl:hidden" /> : null}
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm @xl:@max-4xl:hidden">
        <AvatarGroup>
          {report.people.map((name) => (
            <Avatar key={name} className="size-7" title={name}>
              {/* Sample photos. Put your own in their place. */}
              <AvatarImage src={facePhoto(name)} alt={name} />
              <AvatarFallback>{name[0]}</AvatarFallback>
            </Avatar>
          ))}
          {report.more ? <AvatarGroupCount className="size-7 text-xs">+{report.more}</AvatarGroupCount> : null}
        </AvatarGroup>
      </div>

      <div className="flex items-center justify-between gap-2 text-sm">
        <span className="min-w-0">
          <input
            type="time"
            required
            aria-label={`Time for ${report.name}`}
            value={report.time}
            onChange={(event) => event.target.value && onChange({ time: event.target.value })}
            className="h-6 rounded-sm bg-transparent font-medium tabular-nums outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-calendar-picker-indicator]:hidden"
          />
          <span className="block text-xs text-muted-foreground">{next ? next.words.split(",")[0] : "Not planned"}</span>
        </span>
        <Button variant="outline" size="sm" className="h-8" disabled={isSent} onClick={onSend}>
          {isSent ? <><CheckIcon /> Sent</> : <><SendIcon /> Send now</>}
        </Button>
      </div>
    </li>
  )
}
