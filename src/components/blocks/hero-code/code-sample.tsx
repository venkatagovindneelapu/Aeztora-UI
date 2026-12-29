"use client"

import * as React from "react"

import { CopyButton } from "@/components/ui/copy-button"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { useHighlightedCode } from "@/hooks/use-highlighted-code"

import { samples } from "./data"

function Sample({ id, code }: { id: string; code: string }) {
  const lines = useHighlightedCode(code, id)

  return (
    <pre
      tabIndex={0}
      className="h-full min-h-94 overflow-x-auto px-5 py-4 font-mono text-[0.8125rem] leading-5.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset sm:px-10"
    >
      <code>
        {lines.map((line, i) => (
          <span key={i} className="block min-h-5.5">
            {line}
          </span>
        ))}
      </code>
    </pre>
  )
}

export function CodeSample() {
  const [language, setLanguage] = React.useState(samples[0].id)
  const current = samples.find((sample) => sample.id === language) ?? samples[0]

  return (
    <Tabs
      value={language}
      onValueChange={(value) => setLanguage(`${value}`)}
      className="min-w-0 gap-0 border-t lg:border-r"
    >
      <div className="flex h-12 items-center justify-between gap-4 border-b pr-5 pl-3 sm:pl-8">
        <TabsList
          variant="line"
          aria-label="Language"
          className="group-data-horizontal/tabs:h-full"
        >
          {samples.map((sample) => (
            <TabsTrigger key={sample.id} value={sample.id}>
              {sample.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <CopyButton
          key={current.id}
          value={current.code}
          size="icon-sm"
          aria-label="Copy the example"
          className="-mr-1.5"
        />
      </div>
      {samples.map((sample) => (
        <TabsContent key={sample.id} value={sample.id}>
          <Sample id={sample.id} code={sample.code} />
        </TabsContent>
      ))}
    </Tabs>
  )
}
