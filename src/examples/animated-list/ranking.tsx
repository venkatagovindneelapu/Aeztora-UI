"use client";

import * as React from "react";
import { AnimatedList, AnimatedListItem } from "@/components/ui/animated-list";
import { Tray, TrayAction, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const pages = [
  { path: "/pricing", views: 4210, signups: 96 },
  { path: "/docs/start", views: 3874, signups: 148 },
  { path: "/blog/offline", views: 2960, signups: 21 },
  { path: "/templates", views: 1735, signups: 112 },
];

export default function AnimatedListRanking() {
  const [by, setBy] = React.useState<"views" | "signups">("views");
  const sorted = pages.toSorted((a, b) => b[by] - a[by]);

  return (
    <Tray className="w-full max-w-sm">
      <TrayHeader>
        <TrayTitle>Top pages</TrayTitle>
        <TrayAction>
          <ToggleGroup
            size="sm"
            value={[by]}
            onValueChange={(next) => next[0] && setBy(next[0] as typeof by)}
            aria-label="Sort by"
          >
            <ToggleGroupItem value="views">Views</ToggleGroupItem>
            <ToggleGroupItem value="signups">Sign-ups</ToggleGroupItem>
          </ToggleGroup>
        </TrayAction>
      </TrayHeader>
      <TraySheet className="p-1">
        <AnimatedList className="[--list-gap:0px]">
          {sorted.map((page) => (
            <AnimatedListItem key={page.path} className="flex h-9 items-center justify-between px-3">
              <span className="font-mono text-xs">{page.path}</span>
              <span className="text-muted-foreground tabular-nums">{page[by].toLocaleString("en-US")}</span>
            </AnimatedListItem>
          ))}
        </AnimatedList>
      </TraySheet>
    </Tray>
  );
}
