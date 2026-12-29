import { ArrowDownIcon, ArrowUpIcon, CornerDownLeftIcon } from "lucide-react";
import { Kbd, KbdGroup } from "@/components/ui/kbd";

export default function KbdOutline() {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
      <span className="flex items-center gap-1.5">
        <KbdGroup>
          <Kbd variant="outline">
            <ArrowUpIcon aria-label="Up arrow" />
          </Kbd>
          <Kbd variant="outline">
            <ArrowDownIcon aria-label="Down arrow" />
          </Kbd>
        </KbdGroup>
        Move
      </span>
      <span className="flex items-center gap-1.5">
        <Kbd variant="outline">
          <CornerDownLeftIcon aria-label="Enter" />
        </Kbd>
        Open
      </span>
      <span className="flex items-center gap-1.5">
        <Kbd variant="outline">Esc</Kbd>
        Close
      </span>
    </div>
  );
}
