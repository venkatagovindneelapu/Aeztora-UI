"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/components/ui/segmented-control"

import { posts, topics, type Topic } from "./data"
import { LeadStory } from "./lead-story"
import { Rail } from "./rail"
import { StoryCard } from "./story-card"

/** Two full rows: three stories, then a wide one and one more. */
const FIRST = 5
const pattern = [2, 2, 2, 4, 2] as const

/** Every row ends at the right edge, also when a filter leaves one or two stories. */
function spanOf(index: number, total: number) {
  if (total === 1) return 6
  if (total === 2) return index === 0 ? 4 : 2
  return pattern[index % pattern.length]
}

export function BlogGrid() {
  const [topic, setTopic] = React.useState<Topic | "All">("All")
  const [all, setAll] = React.useState(false)

  const matching = posts.filter((post) => topic === "All" || post.topic === topic)
  const [lead, ...rest] = matching
  const shown = all ? rest : rest.slice(0, FIRST)
  const hidden = rest.length - shown.length

  return (
    <div className="w-full overflow-hidden bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <header>
          <p className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b pb-3 font-mono text-[0.6875rem] tracking-[0.1em] text-muted-foreground uppercase">
            <span className="text-foreground">Issue 48</span>
            <span className="max-sm:hidden">From the makers of Marram, a tide app</span>
            <time dateTime="2026-12-17">December 17, 2026</time>
          </p>
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4 pt-6 sm:pt-8">
            <h1 className="-ml-[0.04em] text-7xl leading-[0.85] font-semibold tracking-[-0.03em] sm:text-9xl">
              The Log
            </h1>
            <p className="max-w-xs text-pretty text-muted-foreground sm:pb-1">
              Tides, weather, boats and the places they meet. Written by people
              who get wet for a living.
            </p>
          </div>
        </header>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-y py-3 sm:mt-10">
          <SegmentedControl
            aria-label="Topic"
            value={topic}
            onValueChange={(value) => {
              setTopic(value as Topic | "All")
              setAll(false)
            }}
          >
            {(["All", ...topics] as const).map((item) => (
              <SegmentedControlItem key={item} value={item}>
                {item}
                <span className="text-xs text-muted-foreground tabular-nums max-sm:hidden">
                  {item === "All"
                    ? posts.length
                    : posts.filter((post) => post.topic === item).length}
                </span>
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
          <p role="status" className="text-sm text-muted-foreground tabular-nums">
            {matching.length} stories, newest first
          </p>
        </div>

        <div className="grid gap-x-10 gap-y-10 py-8 lg:grid-cols-[minmax(0,1fr)_19rem]">
          <div
            key={topic}
            className="animate-in duration-200 fade-in-0 motion-reduce:animate-none"
          >
            <LeadStory post={lead} />
          </div>
          <Rail />
        </div>

        {/* Each story draws its own top and left line. The outer lines are cut off, so the words sit on the page edge. */}
        <div className="-mx-4 [clip-path:inset(0_1rem)] sm:-mx-6 sm:[clip-path:inset(0_1.5rem)]">
          <div
            key={topic}
            className="-ml-px grid animate-in duration-200 fade-in-0 motion-reduce:animate-none sm:grid-cols-2 lg:grid-cols-6"
          >
            {shown.map((post, i) => (
              <StoryCard key={post.slug} post={post} span={spanOf(i, rest.length)} />
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-5">
          <p className="text-sm text-muted-foreground tabular-nums">
            Showing {shown.length + 1} of {matching.length}
          </p>
          {hidden > 0 ? (
            <Button variant="outline" onClick={() => setAll(true)}>
              Show {hidden} older stories
            </Button>
          ) : (
            <Button variant="outline" render={<a href="#" />} nativeButton={false}>
              Open the archive
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
