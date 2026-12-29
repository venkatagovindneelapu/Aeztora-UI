"use client"

import * as React from "react"
import { LockIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { channels, groups, type ChannelId, type Choices, type EventRow } from "./data"

export function Matrix({
  choices,
  active,
  onChoice,
  onChannel,
}: {
  choices: Choices
  active: Record<ChannelId, boolean>
  onChoice: (event: string, channel: ChannelId, on: boolean) => void
  onChannel: (channel: ChannelId, on: boolean) => void
}) {
  return (
    <Table variant="tray" className="table-fixed">
      <TableHeader>
        <TableRow>
          <TableHead className="pl-4! align-bottom">
            <span className="sr-only">What happens</span>
            {/* The first group's name sits level with the switches. Its row below is for screen readers. */}
            <span aria-hidden className="block pb-1.5 text-muted-foreground">
              {groups[0].name}
            </span>
          </TableHead>
          {channels.map((channel) => (
            <TableHead key={channel.id} className="h-auto! w-14 px-0! sm:w-28">
              <label className="flex cursor-pointer flex-col items-center gap-2 pt-3 pb-3">
                <span
                  className={cn(
                    "flex items-center gap-1.5 transition-colors",
                    active[channel.id] && "text-foreground"
                  )}
                >
                  <channel.icon aria-hidden className="size-4 max-sm:hidden" />
                  {channel.name}
                </span>
                <Switch
                  size="sm"
                  checked={active[channel.id]}
                  onCheckedChange={(on) => onChannel(channel.id, on)}
                />
              </label>
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      {groups.map((group, i) => (
        <React.Fragment key={group.name}>
          <tbody>
            <tr>
              <th
                scope="colgroup"
                colSpan={channels.length + 1}
                className={cn(
                  "border-l border-transparent px-4 pb-1.5 text-left text-[0.8rem] font-medium text-muted-foreground",
                  i === 0 ? "sr-only" : "pt-3"
                )}
              >
                {group.name}
              </th>
            </tr>
          </tbody>
          <TableBody>
            {group.events.map((event) => (
              <TableRow key={event.id}>
                <TableCell className="py-2.5 pr-2! pl-4! whitespace-normal">
                  <span className="block leading-snug font-medium">{event.name}</span>
                  {event.note ? (
                    <span className="mt-0.5 block text-[0.8rem] leading-snug text-pretty text-muted-foreground max-sm:hidden">
                      {event.note}
                    </span>
                  ) : null}
                </TableCell>
                {channels.map((channel) => (
                  <TableCell key={channel.id} className="h-px p-0!">
                    <Cell
                      event={event}
                      channel={channel}
                      on={choices[event.id].includes(channel.id)}
                      active={active[channel.id]}
                      onChange={(on) => onChoice(event.id, channel.id, on)}
                    />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </React.Fragment>
      ))}
    </Table>
  )
}

function Cell({
  event,
  channel,
  on,
  active,
  onChange,
}: {
  event: EventRow
  channel: (typeof channels)[number]
  on: boolean
  active: boolean
  onChange: (on: boolean) => void
}) {
  if (event.never?.includes(channel.id))
    return (
      <span className="flex justify-center text-muted-foreground/60">
        <span aria-hidden className="h-px w-2.5 bg-current" />
        <span className="sr-only">Not sent by {channel.name.toLowerCase()}</span>
      </span>
    )

  if (event.always?.includes(channel.id))
    return (
      <span className="flex justify-center text-muted-foreground">
        <LockIcon aria-hidden className="size-4" />
        <span className="sr-only">Always sent by {channel.name.toLowerCase()}</span>
      </span>
    )

  return (
    // The whole cell is the target, not only the small box.
    <label className="flex size-full min-h-11 items-center justify-center">
      <Checkbox
        aria-label={`${event.name}, ${channel.name.toLowerCase()}`}
        checked={on}
        disabled={!active}
        onCheckedChange={onChange}
      />
    </label>
  )
}
