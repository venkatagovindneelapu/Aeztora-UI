"use client";

import * as React from "react";
import { BoxesIcon, CalendarDaysIcon, SettingsIcon, TruckIcon, UsersRoundIcon } from "lucide-react";
import { RailNav, RailNavItem, RailNavSpacer } from "@/components/ui/rail-nav";

const pages: Record<string, { title: string; note: string; rows: [string, string, string][] }> = {
  runs: {
    title: "Runs today",
    note: "9 vans out, 2 at the depot",
    rows: [
      ["Harbour loop", "14 stops", "Back 12:40"],
      ["Upper town", "22 stops", "Back 14:15"],
      ["Island ferry", "6 stops", "Back 16:05"],
      ["Mill road", "18 stops", "Leaves 13:00"],
    ],
  },
  parcels: {
    title: "Parcels",
    note: "312 in the hall",
    rows: [
      ["Shelf A", "Small", "148"],
      ["Shelf B", "Medium", "96"],
      ["Cage 1", "Large", "51"],
      ["Cold room", "Keep below 6 °C", "17"],
    ],
  },
  week: {
    title: "This week",
    note: "Friday is the busiest day",
    rows: [
      ["Monday", "8 runs", "241"],
      ["Tuesday", "9 runs", "260"],
      ["Wednesday", "11 runs", "312"],
      ["Friday", "13 runs", "405"],
    ],
  },
  drivers: {
    title: "Drivers",
    note: "11 on shift",
    rows: [
      ["Tomas", "Harbour loop", "On time"],
      ["Wanjiru", "Upper town", "On time"],
      ["Okke", "Island ferry", "8 min late"],
      ["Selma", "Mill road", "Loading"],
    ],
  },
};

export default function RailNavDemo() {
  const [page, setPage] = React.useState("runs");
  const { title, note, rows } = pages[page] ?? pages.runs;

  return (
    <div className="flex h-80 w-full max-w-lg overflow-hidden rounded-xl bg-background shadow-raised ring-1 ring-foreground/10">
      <RailNav value={page} onValueChange={setPage} label="Depot">
        <RailNavItem value="runs" icon={<TruckIcon />}>Runs</RailNavItem>
        <RailNavItem value="parcels" icon={<BoxesIcon />} count={312}>Parcels</RailNavItem>
        <RailNavItem value="week" icon={<CalendarDaysIcon />}>This week</RailNavItem>
        <RailNavItem value="drivers" icon={<UsersRoundIcon />}>Drivers</RailNavItem>
        <RailNavSpacer />
        <RailNavItem icon={<SettingsIcon />}>Settings</RailNavItem>
      </RailNav>
      <div className="min-w-0 flex-1 p-5">
        <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
        <p className="text-sm text-muted-foreground">{note}</p>
        <ul className="mt-4 divide-y border-y text-sm">
          {rows.map(([name, detail, end]) => (
            <li key={name} className="flex items-center gap-3 py-2.5">
              <span className="truncate font-medium">{name}</span>
              <span className="truncate text-muted-foreground max-sm:hidden">{detail}</span>
              <span className="ml-auto whitespace-nowrap tabular-nums">{end}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
