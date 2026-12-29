import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control";

const sizes = ["sm", "default", "lg"] as const;

export default function SegmentedControlSizes() {
  return (
    <div className="flex flex-col items-center gap-3">
      {sizes.map((size) => (
        <SegmentedControl key={size} size={size} defaultValue="list" aria-label={`View, ${size}`}>
          <SegmentedControlItem value="list">List</SegmentedControlItem>
          <SegmentedControlItem value="board">Board</SegmentedControlItem>
          <SegmentedControlItem value="timeline">Timeline</SegmentedControlItem>
        </SegmentedControl>
      ))}
    </div>
  );
}
