import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control";

const filters = [
  { value: "open", label: "Open", count: 12 },
  { value: "review", label: "In review", count: 4 },
  { value: "closed", label: "Closed", count: 208 },
];

export default function SegmentedControlCounts() {
  return (
    <SegmentedControl defaultValue="open" aria-label="Pull requests">
      {filters.map((filter) => (
        <SegmentedControlItem key={filter.value} value={filter.value}>
          {filter.label}
          <span className="text-xs font-normal text-muted-foreground tabular-nums">{filter.count}</span>
        </SegmentedControlItem>
      ))}
      <SegmentedControlItem value="draft" disabled>
        Drafts
      </SegmentedControlItem>
    </SegmentedControl>
  );
}
