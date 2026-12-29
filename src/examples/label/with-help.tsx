import { CircleHelpIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function LabelWithHelp() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <div className="flex items-center gap-1.5">
        <Label htmlFor="api-origin">Allowed origin</Label>
        <Tooltip>
          <TooltipTrigger
            aria-label="What is an allowed origin?"
            className="rounded-full text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <CircleHelpIcon className="size-3.5" />
          </TooltipTrigger>
          <TooltipContent>The website that may call your API from a browser.</TooltipContent>
        </Tooltip>
      </div>
      <Input id="api-origin" type="url" placeholder="https://app.example.com" />
    </div>
  );
}
