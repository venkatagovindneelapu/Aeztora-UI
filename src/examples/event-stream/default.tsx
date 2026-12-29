"use client";

import * as React from "react";
import { useInView } from "motion/react";
import { EventStream, type StreamEvent } from "@/components/ui/event-stream";

const kinds: Omit<StreamEvent, "id" | "time">[] = [
  { title: "Order paid", detail: "$84.00", level: "success" },
  { title: "Basket started", detail: "Porto" },
  { title: "Card declined", detail: "$212.50", level: "destructive" },
  { title: "Parcel handed over", detail: "2 items", level: "brand" },
  { title: "Order paid", detail: "$36.20", level: "success" },
  { title: "Only 3 left in stock", detail: "Speckled mug", level: "warning" },
  { title: "Review written", detail: "5 of 5" },
];

const clock = (tick: number) => {
  const seconds = 14 * 3600 + 2 * 60 + tick * 3;
  return [seconds / 3600, (seconds / 60) % 60, seconds % 60].map((part) => String(Math.floor(part)).padStart(2, "0")).join(":");
};
const make = (tick: number): StreamEvent => ({ id: String(tick), time: clock(tick), ...kinds[tick % kinds.length] });

export default function EventStreamDemo() {
  const [events, setEvents] = React.useState(() => Array.from({ length: 12 }, (_, index) => make(11 - index)));
  const box = React.useRef<HTMLDivElement>(null);
  const seen = useInView(box);

  React.useEffect(() => {
    if (!seen) return;
    const timer = setInterval(() => setEvents((now) => [make(Number(now[0].id) + 1), ...now].slice(0, 60)), 1600);
    return () => clearInterval(timer);
  }, [seen]);

  return (
    <div ref={box} className="w-full max-w-md">
      <EventStream label="Shop activity" events={events} className="h-72" />
    </div>
  );
}
