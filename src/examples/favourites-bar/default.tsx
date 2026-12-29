"use client";

import * as React from "react";
import { BarChart3Icon, BookMarkedIcon, CalendarDaysIcon, FileTextIcon, MapIcon, PackageIcon, StarIcon, WrenchIcon } from "lucide-react";
import { FavouritesBar, type Favourite } from "@/components/ui/favourites-bar";

const start: Favourite[] = [
  { id: "week", label: "This week", icon: <CalendarDaysIcon /> },
  { id: "route", label: "Route map", icon: <MapIcon /> },
  { id: "repairs", label: "Open repairs", icon: <WrenchIcon /> },
  { id: "parts", label: "Parts on order", icon: <PackageIcon /> },
  { id: "handbook", label: "Handbook", icon: <BookMarkedIcon /> },
  { id: "costs", label: "Costs by lift", icon: <BarChart3Icon /> },
  { id: "forms", label: "Forms", icon: <FileTextIcon /> },
];
const repairs = [
  ["Lift 12, Mill Road", "Door closes too fast", "Today"],
  ["Lift 7, City Hall", "New buttons on floor 3", "Tomorrow"],
  ["Lift 31, Hospital east", "Yearly check", "Friday"],
];

export default function FavouritesBarDemo() {
  const [items, setItems] = React.useState(start);
  const [page, setPage] = React.useState("repairs");

  return (
    <div className="w-full max-w-xl overflow-hidden rounded-xl bg-card shadow-raised ring-1 ring-foreground/10">
      <div className="flex items-center gap-2 border-b bg-muted px-2 py-1">
        <StarIcon aria-hidden className="size-3.5 shrink-0 fill-foreground" />
        <FavouritesBar items={items} onItemsChange={setItems} value={page} onValueChange={setPage} className="flex-1 [--favourites-surface:var(--muted)]" />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold tracking-tight">{items.find((item) => item.id === page)?.label}</h3>
        <ul className="mt-3 divide-y border-y text-sm">
          {repairs.map(([lift, what, when]) => (
            <li key={lift} className="flex gap-3 py-2.5">
              <span className="shrink-0 font-medium">{lift}</span>
              <span className="truncate text-muted-foreground max-sm:hidden">{what}</span>
              <span className="ml-auto whitespace-nowrap">{when}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
