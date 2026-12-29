"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { facePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

import { DAYS, messages } from "./data"
import { Silence } from "./silence"

export function StoryMessages() {
  const [squeezed, setSqueezed] = React.useState(false)
  const [onlyBad, setOnlyBad] = React.useState(false)
  const calm = useReducedMotion()
  const shown = messages.filter((message) => !onlyBad || message.bad)

  return (
    <section aria-labelledby="story-messages-title" className="w-full bg-background px-4 py-16 text-foreground sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-10 lg:grid-cols-[21rem_minmax(0,1fr)]">
        <div className="lg:sticky lg:top-12 lg:self-start">
          <h2 id="story-messages-title" className="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
            {DAYS} days, ten messages
          </h2>
          <p className="mt-4 max-w-sm text-pretty text-muted-foreground">Everything Esra and Joris wrote to each other while we made signs for her clinic. The gaps are as long as they felt: one line is one day.</p>
          <div className="mt-8 max-w-sm border-t">
            <div className="flex items-center justify-between gap-4 border-b py-3">
              <Label htmlFor="story-messages-squeeze">Squeeze the silence</Label>
              <Switch id="story-messages-squeeze" size="lg" checked={squeezed} onCheckedChange={setSqueezed} />
            </div>
            <div className="flex items-center justify-between gap-4 border-b py-3">
              <Label htmlFor="story-messages-bad">Only the bad news</Label>
              <Switch id="story-messages-bad" size="lg" checked={onlyBad} onCheckedChange={setOnlyBad} />
            </div>
          </div>
          <dl className="mt-8 flex gap-10">
            <div className="flex flex-col-reverse">
              <dt className="text-sm text-muted-foreground">late in January</dt>
              <dd className="font-heading text-5xl font-semibold tracking-tight text-muted-foreground tabular-nums">61</dd>
            </div>
            <div className="flex flex-col-reverse">
              <dt className="text-sm text-muted-foreground">late in the last week</dt>
              <dd className="font-heading text-5xl font-semibold tracking-tight tabular-nums">3</dd>
            </div>
          </dl>
        </div>

        <ol aria-label="The messages" className="max-w-3xl">
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((message, index) => {
              const us = message.from === "us"
              const before = shown[index - 1]
              return (
                <motion.li
                  key={message.day}
                  layout={calm ? false : "position"}
                  initial={calm ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: calm ? 0 : 0.15 } }}
                  transition={{ duration: 0.35 }}
                >
                  {before && <Silence days={message.day - before.day} squeezed={squeezed} calm={calm} />}
                  <div className={cn("flex items-end gap-3", us && "flex-row-reverse")}>
                    <Avatar className="size-9">
                      <AvatarImage src={facePhoto(message.who)} alt="" />
                      <AvatarFallback>{message.who[0]}</AvatarFallback>
                    </Avatar>
                    <div className={cn("max-w-md", us && "text-right")}>
                      <p className="mb-1 text-xs text-muted-foreground tabular-nums">
                        {message.who}, {message.date}
                      </p>
                      <p
                        className={cn(
                          "rounded-lg px-4 py-3 text-left text-pretty sm:text-lg",
                          us ? "bg-foreground text-background" : "border bg-card shadow-raised",
                          message.bad && "ring-2 ring-destructive ring-offset-2 ring-offset-background"
                        )}
                      >
                        {message.text}
                      </p>
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </AnimatePresence>
        </ol>
      </div>
    </section>
  )
}
