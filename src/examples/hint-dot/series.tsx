"use client";

import * as React from "react";
import { BellIcon, MapIcon, UsersIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HintDot } from "@/components/ui/hint-dot";
import { samplePhoto } from "@/lib/sample-photos";

const items = [
  { id: "map", name: "Map", Icon: MapIcon, title: "Your walks on a map", description: "Every photo with a place in it shows up here.", photo: "ridge" },
  { id: "crew", name: "Crew", Icon: UsersIcon, title: "Walk with others", description: "Send a link. They see where you are until you stop.", photo: "tent" },
  { id: "alerts", name: "Alerts", Icon: BellIcon, title: "Weather that finds you", description: "A note two hours before rain reaches your path.", photo: "storm" },
];

export default function HintDotSeries() {
  const [read, setRead] = React.useState<string[]>([]);

  return (
    <div className="grid w-full max-w-sm gap-3 text-sm">
      <div className="grid grid-cols-3 gap-3">
        {items.map(({ id, name, Icon, title, description, photo }) => (
          <HintDot
            key={id}
            title={title}
            description={description}
            media={<img src={samplePhoto(photo)} alt="" />}
            read={read.includes(id)}
            onRead={() => setRead((all) => [...all, id])}
          >
            <Button variant="outline" className="h-20 w-full flex-col gap-2">
              <Icon />
              {name}
            </Button>
          </HintDot>
        ))}
      </div>
      <div className="flex h-7 items-center justify-between text-muted-foreground">
        <p aria-live="polite">{read.length === items.length ? "You have seen all of it" : `${items.length - read.length} new things to look at`}</p>
        {read.length ? <Button variant="ghost" size="sm" onClick={() => setRead([])}>Show again</Button> : null}
      </div>
    </div>
  );
}
