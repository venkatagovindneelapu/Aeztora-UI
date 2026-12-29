"use client";

import * as React from "react";
import { useInView } from "motion/react";
import { EventStream, type StreamEvent } from "@/components/ui/event-stream";
import { Toggle } from "@/components/ui/toggle";

const log: StreamEvent[] = [
  { id: "9", time: "09:41:07", title: "Pump 2 back to normal", detail: "4.1 bar", level: "success" },
  { id: "8", time: "09:40:52", title: "Pressure high on pump 2", detail: "6.8 bar", level: "warning" },
  { id: "7", time: "09:38:15", title: "Valve C did not close", detail: "Tried 3 times", level: "destructive" },
  { id: "6", time: "09:36:40", title: "Pressure high on pump 1", detail: "6.4 bar", level: "warning" },
  { id: "5", time: "09:35:02", title: "Night programme finished", detail: "7 h 20 min", level: "success" },
  { id: "4", time: "09:31:29", title: "Tank half full", detail: "4,200 l", level: "warning" },
];
const levels = [
  { id: "destructive", name: "Errors" },
  { id: "warning", name: "Warnings" },
  { id: "success", name: "Solved" },
] as const;

export default function EventStreamFilterDemo() {
  const [events, setEvents] = React.useState(log);
  const [hidden, setHidden] = React.useState<string[]>(["success"]);

  const box = React.useRef<HTMLDivElement>(null);
  const seen = useInView(box);

  // Something small happens every few seconds.
  React.useEffect(() => {
    if (!seen) return;
    const timer = setInterval(() => {
      setEvents((now) => {
        const next = Number(now[0].id) + 1;
        const from = log[(next * 5) % log.length];
        const seconds = 41 * 60 + 7 + (next - 9) * 11;
        const time = `09:${String(Math.floor(seconds / 60) % 60).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
        return [{ ...from, id: String(next), time }, ...now].slice(0, 40);
      });
    }, 1500);
    return () => clearInterval(timer);
  }, [seen]);

  return (
    <div ref={box} className="grid w-full max-w-md gap-2">
      <div className="flex flex-wrap gap-1.5">
        {levels.map((level) => (
          <Toggle
            key={level.id}
            variant="outline"
            size="sm"
            pressed={!hidden.includes(level.id)}
            onPressedChange={(on) => setHidden((now) => (on ? now.filter((id) => id !== level.id) : [...now, level.id]))}
          >
            {level.name}
            <span className="text-muted-foreground tabular-nums">{events.filter((event) => event.level === level.id).length}</span>
          </Toggle>
        ))}
      </div>
      <EventStream label="Water plant" defaultPaused events={events.filter((event) => !hidden.includes(event.level ?? ""))} className="h-64" />
    </div>
  );
}
