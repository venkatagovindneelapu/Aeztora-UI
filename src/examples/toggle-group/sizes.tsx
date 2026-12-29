import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const ranges = ["Day", "Week", "Month", "Year"];

export default function ToggleGroupSizes() {
  return (
    <div className="flex flex-col items-center gap-4">
      {(["sm", "default", "lg"] as const).map((size) => (
        <ToggleGroup key={size} variant="tray" size={size} required defaultValue={["Week"]} aria-label={`Range, ${size}`}>
          {ranges.map((range) => (
            <ToggleGroupItem key={range} value={range}>
              {range}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      ))}
    </div>
  );
}
