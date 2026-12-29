"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { LoadingBar } from "@/components/ui/loading-bar"
import { Tray, TrayAction, TrayDescription, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray"

const weeks = [
  [["Oats, 25 kg", "$31.20"], ["Rye flour, 10 kg", "$18.40"], ["Sea salt, 5 kg", "$9.75"]],
  [["Spelt flour, 10 kg", "$22.60"], ["Fresh yeast, 1 kg", "$6.10"], ["Sunflower seeds, 5 kg", "$14.90"]],
]

export default function LoadingBarCard() {
  const [week, setWeek] = React.useState(0)
  const [loading, setLoading] = React.useState(false)

  React.useEffect(() => {
    if (!loading) return
    const timer = setTimeout(() => {
      setWeek((now) => 1 - now)
      setLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [loading])

  return (
    <Tray className="w-full max-w-sm">
      <TrayHeader>
        <TrayTitle>Deliveries</TrayTitle>
        <TrayDescription>Week {24 + week}</TrayDescription>
        <TrayAction>
          <Button size="sm" variant="ghost" disabled={loading} onClick={() => setLoading(true)}>
            {week ? "Week before" : "Next week"}
          </Button>
        </TrayAction>
      </TrayHeader>
      <TraySheet className="relative overflow-hidden p-0">
        <LoadingBar position="box" tone="ink" delay={0} loading={loading} label="Loading deliveries" />
        <ul className="divide-y">
          {weeks[week].map(([name, price]) => (
            <li key={name} className="flex justify-between gap-3 px-3 py-2.5">
              <span>{name}</span>
              <span className="text-muted-foreground tabular-nums">{price}</span>
            </li>
          ))}
        </ul>
      </TraySheet>
    </Tray>
  )
}
