"use client"

import * as React from "react"

import { CopyButton } from "@/components/ui/copy-button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { managers, steps, type Manager } from "./data"

export function QuickStart() {
  const [manager, setManager] = React.useState<Manager>("npm")

  return (
    <div className="flex flex-col border-t lg:border-t-0">
      <div className="flex h-12 items-center justify-between gap-4 border-b px-5">
        <h2 className="text-sm font-medium">Set it up</h2>
        <Tabs
          value={manager}
          onValueChange={(value) => setManager(value as Manager)}
          className="h-full"
        >
          <TabsList
            variant="line"
            aria-label="Package manager"
            className="group-data-horizontal/tabs:h-full"
          >
            {managers.map((name) => (
              <TabsTrigger key={name} value={name} className="font-mono text-xs">
                {name}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
      <ol className="flex flex-1 flex-col divide-y">
        {steps(manager).map((step, i) => (
          <li
            key={step.title}
            className="grid flex-1 grid-cols-[1.25rem_minmax(0,1fr)_auto] content-center items-center gap-x-3 px-5 py-4"
          >
            <span className="text-sm text-muted-foreground tabular-nums">
              {i + 1}
            </span>
            <span className="text-sm text-muted-foreground">{step.title}</span>
            <code className="col-start-2 truncate font-mono text-[0.8125rem] leading-6">
              {step.command}
            </code>
            <CopyButton
              value={step.command}
              variant="outline"
              size="icon-sm"
              aria-label={`Copy ${step.command}`}
              className="col-start-3 row-span-2 row-start-1"
            />
          </li>
        ))}
      </ol>
    </div>
  )
}
