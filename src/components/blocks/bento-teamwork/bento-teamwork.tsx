"use client"

import { AvatarGroup } from "@/components/ui/avatar"
import {
  BentoCell,
  BentoContent,
  BentoGrid,
  BentoMedia,
  BentoText,
  BentoTitle,
} from "@/components/ui/bento-grid"

import { Board } from "./board"
import { Comments } from "./comments"
import { people, type PersonId } from "./data"
import { Inbox } from "./inbox"
import { MonthView } from "./month-view"
import { Person } from "./person"
import { Spread } from "./spread"
import { useNotes } from "./use-notes"

/** A pinwheel: four long cells turn around the calendar in the middle. */
export function BentoTeamwork() {
  const { notes, notify, read } = useNotes()

  return (
    <section
      aria-labelledby="bento-teamwork-title"
      className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-x-12 gap-y-6 lg:flex-row lg:items-end lg:justify-between">
          <h2
            id="bento-teamwork-title"
            className="max-w-2xl text-4xl leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:text-5xl lg:text-6xl"
          >
            One table for the whole issue
          </h2>
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <AvatarGroup>
                {(Object.keys(people) as PersonId[]).map((id) => (
                  <Person key={id} id={id} size="default" />
                ))}
              </AvatarGroup>
              <p className="text-sm font-medium sm:text-base">Five people, one magazine</p>
            </div>
            <p className="mt-3 text-pretty text-muted-foreground sm:text-base">
              Foldout keeps the draft, the board and the dates together. Move a card or answer a
              comment, and the inbox hears about it.
            </p>
          </div>
        </div>

        <BentoGrid className="mt-10 sm:mt-14 [--bento-row:--spacing(78)]" fullAt="lg">
          <BentoCell rowSpan={2}>
            <BentoContent>
              <BentoTitle>Talk next to the words</BentoTitle>
              <BentoText>Pick a marked phrase to open its thread.</BentoText>
            </BentoContent>
            <BentoMedia>
              <Comments notify={notify} />
            </BentoMedia>
          </BentoCell>

          <BentoCell colSpan={2}>
            <BentoContent>
              <BentoTitle>A board that fits on one screen</BentoTitle>
              <BentoText>Drag a card, or hold Space and use the arrow keys.</BentoText>
            </BentoContent>
            <Board notify={notify} />
          </BentoCell>

          <BentoCell>
            <BentoContent>
              <BentoTitle>Dates everyone can see</BentoTitle>
              <BentoText>Twenty-seven pages to go before the printer.</BentoText>
            </BentoContent>
            <BentoMedia>
              <MonthView notify={notify} />
            </BentoMedia>
          </BentoCell>

          <BentoCell rowSpan={2}>
            <Inbox notes={notes} read={read} />
          </BentoCell>

          <BentoCell colSpan={2}>
            <BentoContent>
              <BentoTitle>Four pairs of hands on one spread</BentoTitle>
              <BentoText>Pick a face to follow them around the page.</BentoText>
            </BentoContent>
            <Spread />
          </BentoCell>
        </BentoGrid>
      </div>
    </section>
  )
}
