"use client";

import * as React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Tray, TrayAction, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

const tasks = [
  { id: "copy", title: "Send final copy to the printer", due: "Mon" },
  { id: "room", title: "Book the room for the review", due: "Tue" },
  { id: "quote", title: "Compare the two paper quotes", due: "Wed" },
  { id: "proof", title: "Sign off the colour proof", due: "Fri" },
];

export default function CheckboxList() {
  const [done, setDone] = React.useState(["copy"]);

  return (
    <Tray className="w-full max-w-sm">
      <TrayHeader>
        <TrayTitle>This week</TrayTitle>
        <TrayAction className="text-xs text-muted-foreground tabular-nums">
          {done.length} of {tasks.length} done
        </TrayAction>
      </TrayHeader>
      <TraySheet className="divide-y p-0">
        {tasks.map((task) => (
          <label key={task.id} className="flex items-center gap-3 px-3 py-2.5">
            <Checkbox
              checked={done.includes(task.id)}
              onCheckedChange={(checked) =>
                setDone(checked ? [...done, task.id] : done.filter((id) => id !== task.id))
              }
            />
            <span className="min-w-0 flex-1 truncate transition-colors peer-data-checked:text-muted-foreground peer-data-checked:line-through">
              {task.title}
            </span>
            <span className="text-xs text-muted-foreground">{task.due}</span>
          </label>
        ))}
      </TraySheet>
    </Tray>
  );
}
