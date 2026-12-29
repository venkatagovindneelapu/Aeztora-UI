"use client";

import * as React from "react";
import { PlusIcon, XIcon } from "lucide-react";
import { AnimatedList, AnimatedListItem } from "@/components/ui/animated-list";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AnimatedListTasks() {
  const [tasks, setTasks] = React.useState(["Book the hall", "Send the menu to print", "Confirm the band"]);
  const [draft, setDraft] = React.useState("");

  function add(event: React.FormEvent) {
    event.preventDefault();
    const task = draft.trim();
    if (!task || tasks.includes(task)) return;
    setTasks([...tasks, task]);
    setDraft("");
  }

  return (
    <div className="w-full max-w-sm rounded-xl border p-1 text-sm">
      <AnimatedList enterFrom="bottom" className="[--list-gap:0px]">
        {tasks.map((task) => (
          <AnimatedListItem key={task} className="flex h-9 items-center justify-between rounded-lg pr-1 pl-3.5 hover:bg-muted">
            {task}
            <Button
              variant="ghost"
              size="icon-sm"
              className="text-muted-foreground"
              aria-label={`Remove ${task}`}
              onClick={() => setTasks(tasks.filter((other) => other !== task))}
            >
              <XIcon />
            </Button>
          </AnimatedListItem>
        ))}
      </AnimatedList>
      <form onSubmit={add} className="flex gap-1 p-1">
        <Input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Add a task" aria-label="New task" />
        <Button type="submit" size="icon" aria-label="Add task">
          <PlusIcon />
        </Button>
      </form>
    </div>
  );
}
