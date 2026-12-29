import { ChevronsUpDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const row = "flex justify-between rounded-lg border bg-card px-3 py-2 text-sm tabular-nums";

export default function CollapsibleDemo() {
  return (
    <Collapsible className="w-full max-w-sm">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-sm font-medium">3 payments this month</h3>
        <CollapsibleTrigger render={<Button variant="ghost" size="icon-sm" aria-label="Show all payments" />}>
          <ChevronsUpDownIcon />
        </CollapsibleTrigger>
      </div>
      <div className={row}>
        <span>Studio rent</span>
        <span>$1,450.00</span>
      </div>
      <CollapsibleContent>
        <div className="flex flex-col gap-2 pt-2">
          <div className={row}>
            <span>Paper and ink</span>
            <span>$212.80</span>
          </div>
          <div className={row}>
            <span>Courier</span>
            <span>$64.15</span>
          </div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
