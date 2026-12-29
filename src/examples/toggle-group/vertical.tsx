import { EraserIcon, MousePointer2Icon, PenLineIcon, SquareIcon, TypeIcon } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const tools = [
  { value: "select", label: "Select", icon: MousePointer2Icon },
  { value: "draw", label: "Draw", icon: PenLineIcon },
  { value: "shape", label: "Shape", icon: SquareIcon },
  { value: "text", label: "Text", icon: TypeIcon },
  { value: "erase", label: "Erase", icon: EraserIcon },
];

export default function ToggleGroupVertical() {
  return (
    <div className="rounded-xl border bg-card p-1 shadow-raised">
      <ToggleGroup
        orientation="vertical"
        size="icon"
        spacing={0.5}
        required
        defaultValue={["draw"]}
        aria-label="Drawing tool"
      >
        {tools.map(({ value, label, icon: Icon }) => (
          <ToggleGroupItem key={value} value={value} aria-label={label} className="rounded-md">
            <Icon />
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
