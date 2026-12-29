import { InboxIcon, MessageSquareIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function BadgeCounts() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button variant="outline">
        <InboxIcon data-icon="inline-start" />
        Inbox
        <Badge variant="secondary" className="-mr-1 min-w-5 px-1.5 tabular-nums">
          12
        </Badge>
      </Button>
      <Button variant="outline">
        <MessageSquareIcon data-icon="inline-start" />
        Mentions
        <Badge variant="brand" className="-mr-1 min-w-5 px-1.5 tabular-nums">
          3
        </Badge>
      </Button>
    </div>
  );
}
