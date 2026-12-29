"use client";

import * as React from "react";
import { StarIcon } from "lucide-react";
import { Toggle } from "@/components/ui/toggle";

export default function ToggleControlled() {
  const [starred, setStarred] = React.useState(true);

  return (
    <Toggle
      variant="outline"
      pressed={starred}
      onPressedChange={setStarred}
      aria-label="Star this project"
      className="aria-pressed:bg-transparent aria-pressed:hover:bg-muted"
    >
      <StarIcon data-icon="inline-start" className="group-aria-pressed/toggle:fill-current" />
      {starred ? "Starred" : "Star"}
      <span className="ml-1 flex items-center self-stretch border-l border-input pl-2.5 text-muted-foreground tabular-nums">
        {starred ? 129 : 128}
      </span>
    </Toggle>
  );
}
