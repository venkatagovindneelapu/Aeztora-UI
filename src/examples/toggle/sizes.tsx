import { PinIcon } from "lucide-react";
import { Toggle } from "@/components/ui/toggle";

export default function ToggleSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Toggle variant="outline" size="sm">
        <PinIcon data-icon="inline-start" />
        Small
      </Toggle>
      <Toggle variant="outline">
        <PinIcon data-icon="inline-start" />
        Default
      </Toggle>
      <Toggle variant="outline" size="lg">
        <PinIcon data-icon="inline-start" />
        Large
      </Toggle>
    </div>
  );
}
