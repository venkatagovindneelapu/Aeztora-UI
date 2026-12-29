"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { StatusPicker, type PickerStatus } from "@/components/ui/status-picker";

const statuses: PickerStatus[] = [
  { value: "todo", label: "To do", progress: 0 },
  { value: "doing", label: "Working on it", progress: 0.5 },
  { value: "check", label: "Someone checks it", progress: 0.8 },
  { value: "done", label: "Done", progress: 1 },
];
const first = [
  { id: "a", name: "Book the hall", due: "Today", status: "done" },
  { id: "b", name: "Posters to the printer", due: "Today", status: "check" },
  { id: "c", name: "Ask Wen about the lights", due: "Tomorrow", status: "doing" },
  { id: "d", name: "Chairs, 120 of them", due: "Friday", status: "todo" },
  { id: "e", name: "Soup for the band", due: "Saturday", status: "todo" },
];

export default function StatusPickerList() {
  const [tasks, setTasks] = React.useState(first);
  const done = tasks.filter((task) => task.status === "done").length;

  return (
    <div className="w-full max-w-sm text-sm">
      <p className="flex items-baseline justify-between px-2.5 pb-2">
        <span className="font-medium">Winter concert</span>
        <span className="text-muted-foreground tabular-nums">{done} of {tasks.length} done</span>
      </p>
      <ul className="divide-y border-y">
        {tasks.map((task) => (
          <li key={task.id} className="flex h-11 items-center gap-1.5 pr-2.5">
            <StatusPicker
              iconOnly
              statuses={statuses}
              value={task.status}
              label={task.name}
              onValueChange={(status) => setTasks(tasks.map((other) => (other.id === task.id ? { ...other, status } : other)))}
            />
            <span className={cn("truncate font-medium transition-colors", task.status === "done" && "text-muted-foreground line-through")}>{task.name}</span>
            <span className="ml-auto text-muted-foreground">{task.due}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
