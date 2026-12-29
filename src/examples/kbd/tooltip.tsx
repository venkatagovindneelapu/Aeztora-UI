"use client";

import { SaveIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { KbdShortcut } from "@/components/ui/kbd";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function KbdTooltip() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="Save draft" />}>
        <SaveIcon />
      </TooltipTrigger>
      <TooltipContent className="pr-1.5">
        Save draft
        <KbdShortcut keys="mod+s" />
      </TooltipContent>
    </Tooltip>
  );
}
