"use client"

import * as React from "react"
import { ArrowRightIcon, CheckIcon, ThumbsDownIcon, ThumbsUpIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Input } from "@/components/ui/input"
import { Code } from "./code"
import { checkCode, problems, sections, sendCode, type Language } from "./data"
import { ReadingList } from "./reading-list"
import { SideList } from "./side-list"

function Part({ index, children }: { index: number; children: React.ReactNode }) {
  return (
    <section id={sections[index].id} className="scroll-mt-20 border-t py-10 leading-relaxed text-pretty">
      <h2 className="mb-3 font-heading text-2xl font-semibold tracking-tight">{sections[index].title}</h2>
      {children}
    </section>
  )
}

export function DocsGuide() {
  const [language, setLanguage] = React.useState<Language>("curl")
  const [typed, setTyped] = React.useState("tidemill-main")
  const [helped, setHelped] = React.useState<boolean | null>(null)
  const account = typed.trim().replace(/[^\w-]/g, "-") || "your-account"
  const code = { account, language, onLanguage: setLanguage }

  return (
    <div className="w-full bg-background text-foreground">
      <div className="mx-auto grid max-w-7xl gap-x-12 px-4 sm:px-6 lg:grid-cols-[13rem_minmax(0,1fr)] lg:px-8 xl:grid-cols-[13rem_minmax(0,1fr)_12rem]">
        <aside className="sticky top-14 hidden max-h-[calc(100svh-3.5rem)] self-start overflow-y-auto px-1 py-10 lg:block">
          <SideList />
        </aside>
        <Collapsible className="border-b py-3 lg:hidden">
          <CollapsibleTrigger render={<Button variant="outline" className="w-full" />}>All guides</CollapsibleTrigger>
          <CollapsibleContent>
            <div className="px-1 pt-4 pb-3">
              <SideList />
            </div>
          </CollapsibleContent>
        </Collapsible>

        <main className="max-w-3xl min-w-0 py-10">
          <p className="text-sm text-muted-foreground">Start</p>
          <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Connect your first bill</h1>
          <p className="mt-4 text-lg text-pretty text-muted-foreground">Ten minutes, one key, and the first map of your costs. Nothing you do here can change your cloud.</p>
          <label className="mt-8 mb-10 flex flex-col gap-2 rounded-xl bg-muted/50 p-4 text-sm ring-1 ring-foreground/10 sm:flex-row sm:items-center sm:gap-4">
            <span className="flex-1">
              <span className="block font-medium">Your account name</span>
              <span className="text-muted-foreground">Type it once. Every sample below uses it.</span>
            </span>
            <Input value={typed} onChange={(event) => setTyped(event.target.value)} spellCheck={false} autoComplete="off" className="bg-background font-mono sm:w-56" />
          </label>

          <Part index={0}>
            <p>You need three things:</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {["A cloud account with at least one paid month", "The right to make keys in it, or somebody who has it", "A Penstock workspace. The free month is enough"].map((item) => (
                <li key={item} className="flex gap-2.5">
                  <CheckIcon className="mt-1 size-4 shrink-0 text-brand" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </Part>
          <Part index={1}>
            <p>
              Open the access page of your cloud and make a key with the role <code className="bg-muted px-1.5 py-0.5 font-mono text-[0.85em]">viewer</code>. We refuse keys that can change something, so a mistake here is not dangerous.
            </p>
            <p className="mt-4">
              Keep it in your environment as <code className="bg-muted px-1.5 py-0.5 font-mono text-[0.85em]">PENSTOCK_KEY</code>. Never put it in your code.
            </p>
          </Part>
          <Part index={2}>
            <p>Twelve months are enough to know your seasons. Send fewer and the first forecasts are wider.</p>
            <Code samples={sendCode} {...code} />
          </Part>
          <Part index={3}>
            <p>
              Reading a year takes about four minutes. When the status is <code className="bg-muted px-1.5 py-0.5 font-mono text-[0.85em]">ready</code>, the map is too.
            </p>
            <Code samples={checkCode} {...code} />
          </Part>
          <Part index={4}>
            <dl className="divide-y border-y">
              {problems.map((problem) => (
                <div key={problem.code} className="grid gap-x-6 gap-y-1 py-3.5 text-sm sm:grid-cols-[11rem_1fr]">
                  <dt className="font-mono text-[0.8125rem] font-medium">{problem.code}</dt>
                  <dd className="text-muted-foreground">{problem.text}</dd>
                </div>
              ))}
            </dl>
          </Part>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t pt-6">
            <div role="group" aria-label="Did this help?" className="flex items-center gap-2 text-sm">
              <span aria-live="polite">{helped === null ? "Did this help?" : helped ? "Good to hear." : "Sorry. We read this page again tonight."}</span>
              <Button size="icon" variant="ghost" aria-label="Yes" aria-pressed={helped === true} className="aria-pressed:bg-muted" onClick={() => setHelped(true)}><ThumbsUpIcon /></Button>
              <Button size="icon" variant="ghost" aria-label="No" aria-pressed={helped === false} className="aria-pressed:bg-muted" onClick={() => setHelped(false)}><ThumbsDownIcon /></Button>
            </div>
            <Button variant="outline" nativeButton={false} render={<a href="#product" />}>
              Next: read the cost map
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
          </div>
        </main>

        <aside className="sticky top-14 hidden self-start py-10 xl:block">
          <ReadingList />
        </aside>
      </div>
    </div>
  )
}
