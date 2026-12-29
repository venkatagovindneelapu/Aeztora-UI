"use client";

import * as React from "react";
import { AgendaList, type AgendaDay } from "@/components/ui/agenda-list";

const days: AgendaDay[] = [
  {
    id: "1",
    weekday: "Sat",
    date: "7",
    events: [
      { id: "a", start: "07:40", end: "09:55", title: "Ferry to Holm", detail: "Deck 5", tone: "brand" },
      { id: "b", start: "11:30", end: "14:30", title: "Walk to the lighthouse", detail: "9 km, one steep part" },
      { id: "c", start: "19:00", end: "20:30", title: "Dinner at the smokehouse", detail: "Table for two" },
    ],
  },
  {
    id: "2",
    weekday: "Sun",
    date: "8",
    events: [
      { id: "d", start: "10:00", end: "12:00", title: "Kayaks", detail: "Wear wool" },
      { id: "e", start: "17:15", end: "19:30", title: "Ferry home", detail: "Be there at 16:45", tone: "brand" },
    ],
  },
];

export default function AgendaListTrip() {
  const [picked, setPicked] = React.useState<string>();

  return (
    <div className="grid w-full max-w-md gap-2">
      <AgendaList label="Weekend on Holm" days={days} showWeek={false} gapFrom={60} viewClassName="h-auto" onEventClick={(event) => setPicked(event.title)} />
      <p aria-live="polite" className="text-center text-sm text-muted-foreground">
        {picked ? `You picked: ${picked}` : "Press an entry to pick it."}
      </p>
    </div>
  );
}
