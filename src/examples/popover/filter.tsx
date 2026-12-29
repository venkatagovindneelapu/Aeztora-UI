"use client";

import * as React from "react";
import { CirclePlusIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const teams = [
  { name: "Design", count: 14 },
  { name: "Engineering", count: 52 },
  { name: "Finance", count: 6 },
  { name: "Support", count: 23 },
];

export default function PopoverFilter() {
  const [chosen, setChosen] = React.useState(["Design"]);

  function toggle(name: string) {
    setChosen((list) => (list.includes(name) ? list.filter((item) => item !== name) : [...list, name]));
  }

  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" className="border-dashed" />}>
        <CirclePlusIcon data-icon="inline-start" />
        Team
        {chosen.length ? <Badge variant="secondary">{chosen.length}</Badge> : null}
      </PopoverTrigger>
      <PopoverContent align="start" className="w-52 gap-0 p-0">
        <div role="group" aria-label="Team" className="p-1">
          {teams.map((team) => (
            <label
              key={team.name}
              className="flex h-8 items-center gap-2.5 rounded-md px-2 select-none hover:bg-accent"
            >
              <Checkbox checked={chosen.includes(team.name)} onCheckedChange={() => toggle(team.name)} />
              {team.name}
              <span className="ml-auto text-xs text-muted-foreground tabular-nums">{team.count}</span>
            </label>
          ))}
        </div>
        <div className="border-t p-1">
          <Button
            variant="ghost"
            className="w-full"
            disabled={!chosen.length}
            onClick={() => setChosen([])}
          >
            Clear filter
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
