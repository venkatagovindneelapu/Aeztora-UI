import { ArchiveIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="outline" size="icon" aria-label="Archive" />}>
        <ArchiveIcon />
      </TooltipTrigger>
      <TooltipContent>
        Archive <Kbd>E</Kbd>
      </TooltipContent>
    </Tooltip>
  );
}
