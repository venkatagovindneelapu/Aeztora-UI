import { InfoIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function TooltipSurface() {
  return (
    <div className="flex items-center gap-1 text-sm">
      <span className="text-muted-foreground">Churn</span>
      <Tooltip>
        <TooltipTrigger render={<Button variant="ghost" size="icon-xs" aria-label="What is churn?" />}>
          <InfoIcon className="text-muted-foreground" />
        </TooltipTrigger>
        <TooltipContent variant="surface">
          <p className="font-medium">Churn</p>
          <p className="mt-1 text-muted-foreground">
            Customers who left this month, divided by those you had on the first day.
          </p>
        </TooltipContent>
      </Tooltip>
      <span className="ml-2 font-medium tabular-nums">2.4%</span>
    </div>
  );
}
