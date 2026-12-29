"use client";

import * as React from "react";
import { BoldIcon, ItalicIcon, LinkIcon, ListChecksIcon, QuoteIcon, StrikethroughIcon } from "lucide-react";
import { GlidingTooltip, GlidingTooltipTrigger } from "@/components/ui/gliding-tooltip";
import { Toggle } from "@/components/ui/toggle";

const tools = [
  { tip: "Bold", keys: "mod+b", Icon: BoldIcon },
  { tip: "Italic", keys: "mod+i", Icon: ItalicIcon },
  { tip: "Cross out", keys: "mod+shift+x", Icon: StrikethroughIcon },
  { tip: "Turn into a link", keys: "mod+k", Icon: LinkIcon },
  { tip: "Quote", Icon: QuoteIcon },
  { tip: "List with boxes to tick", keys: "mod+shift+9", Icon: ListChecksIcon },
];

export default function GlidingTooltipDemo() {
  const [bold, setBold] = React.useState(false);

  return (
    <div className="grid w-full max-w-sm gap-px bg-border shadow-raised ring-1 ring-foreground/10">
      <GlidingTooltip>
        <div role="toolbar" aria-label="Text" className="flex gap-0.5 bg-card p-1.5">
          {tools.map(({ tip, keys, Icon }) => (
            <GlidingTooltipTrigger
              key={tip}
              tip={tip}
              keys={keys}
              render={<Toggle {...(tip === "Bold" && { pressed: bold, onPressedChange: setBold })} />}
            >
              <Icon />
            </GlidingTooltipTrigger>
          ))}
        </div>
      </GlidingTooltip>
      <p className="bg-card p-4 text-sm leading-relaxed text-pretty">
        Bring rope, a torch and <span className={bold ? "font-bold" : ""}>dry socks</span>. The hut has wood, but no kettle.
      </p>
    </div>
  );
}
