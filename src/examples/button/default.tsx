import { ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button>
        Create project
        <ArrowRightIcon data-icon="inline-end" />
      </Button>
      <Button variant="outline">Preview</Button>
      <Button variant="ghost">Cancel</Button>
    </div>
  );
}
