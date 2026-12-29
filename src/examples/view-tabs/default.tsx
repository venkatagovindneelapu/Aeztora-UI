"use client";

import * as React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Toggle } from "@/components/ui/toggle";
import { ViewTabs, type SavedView } from "@/components/ui/view-tabs";
import { facePhoto } from "@/lib/sample-photos";

const jobs = [
  { title: "Repair the north gate", who: "Ewan Reid", state: "Open" },
  { title: "Order new oars", who: "Sanna Lind", state: "Waiting" },
  { title: "Paint buoy 14", who: "Tariq Aziz", state: "Open" },
  { title: "Check the life jackets", who: "Noor Haddad", state: "Done" },
  { title: "Clean the boat hall", who: "Ewan Reid", state: "Waiting" },
];
const states = ["Open", "Waiting", "Done"];

// Sample photos. Put your own in their place.
export default function ViewTabsDemo() {
  const [views, setViews] = React.useState<SavedView[]>([
    { id: "todo", name: "To do" },
    { id: "blocked", name: "Waiting" },
    { id: "season", name: "This season" },
  ]);
  const [saved, setSaved] = React.useState<Record<string, string[]>>({ todo: ["Open", "Waiting"], blocked: ["Waiting"], season: states });
  const [view, setView] = React.useState("todo");
  const [shown, setShown] = React.useState(["Open"]);
  const changed = [...shown].sort().join() !== [...(saved[view] ?? [])].sort().join();

  const open = (id: string, from = saved) => {
    setView(id);
    setShown(from[id] ?? states);
  };
  const add = (name: string, filter: string[]) => {
    const id = `view-${views.length}-${name}`;
    const next = { ...saved, [id]: filter };
    setSaved(next);
    setViews([...views, { id, name }]);
    open(id, next);
  };

  return (
    <div className="w-full max-w-xl">
      <ViewTabs
        views={views}
        onViewsChange={setViews}
        value={view}
        onValueChange={open}
        onAdd={() => add("New view", shown)}
        onDuplicate={(item) => add(`${item.name} copy`, saved[item.id])}
        changed={changed}
        onSave={() => setSaved({ ...saved, [view]: shown })}
        onUndo={() => setShown(saved[view])}
      />
      <div className="flex gap-1.5 py-3">
        {states.map((state) => (
          <Toggle key={state} size="sm" variant="outline" pressed={shown.includes(state)} onPressedChange={(on) => setShown(on ? [...shown, state] : shown.filter((item) => item !== state))}>
            {state}
          </Toggle>
        ))}
      </div>
      <ul className="divide-y rounded-lg bg-card text-sm shadow-raised ring-1 ring-foreground/10">
        {jobs
          .filter((job) => shown.includes(job.state))
          .map((job) => (
            <li key={job.title} className="flex items-center gap-2.5 px-3 py-2">
              <Avatar size="sm">
                <AvatarImage src={facePhoto(job.who)} alt={job.who} />
                <AvatarFallback>{job.who[0]}</AvatarFallback>
              </Avatar>
              <span className="min-w-0 flex-1 truncate">{job.title}</span>
              <span className="text-muted-foreground">{job.state}</span>
            </li>
          ))}
      </ul>
    </div>
  );
}
