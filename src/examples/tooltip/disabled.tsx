import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function TooltipDisabled() {
  return (
    <Tooltip>
      <TooltipTrigger
        render={<span tabIndex={0} className="rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50" />}
      >
        <Button disabled>Publish</Button>
      </TooltipTrigger>
      <TooltipContent>Add a title before you publish</TooltipContent>
    </Tooltip>
  );
}
