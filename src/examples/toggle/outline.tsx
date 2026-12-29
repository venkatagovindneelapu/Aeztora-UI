import { GridIcon, MagnetIcon, RulerIcon } from "lucide-react";
import { Toggle } from "@/components/ui/toggle";

export default function ToggleOutline() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Toggle variant="outline" defaultPressed>
        <GridIcon data-icon="inline-start" />
        Grid
      </Toggle>
      <Toggle variant="outline">
        <RulerIcon data-icon="inline-start" />
        Rulers
      </Toggle>
      <Toggle variant="outline" disabled>
        <MagnetIcon data-icon="inline-start" />
        Snap
      </Toggle>
    </div>
  );
}
