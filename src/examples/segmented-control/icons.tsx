import { CalendarDaysIcon, Columns3Icon, LayoutGridIcon, ListIcon, RowsIcon } from "lucide-react";
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control";

export default function SegmentedControlIcons() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <SegmentedControl defaultValue="board" aria-label="View">
        <SegmentedControlItem value="list">
          <ListIcon />
          List
        </SegmentedControlItem>
        <SegmentedControlItem value="board">
          <Columns3Icon />
          Board
        </SegmentedControlItem>
        <SegmentedControlItem value="calendar">
          <CalendarDaysIcon />
          Calendar
        </SegmentedControlItem>
      </SegmentedControl>

      <SegmentedControl defaultValue="grid" aria-label="Density">
        <SegmentedControlItem value="grid" square aria-label="Grid">
          <LayoutGridIcon />
        </SegmentedControlItem>
        <SegmentedControlItem value="rows" square aria-label="Rows">
          <RowsIcon />
        </SegmentedControlItem>
      </SegmentedControl>
    </div>
  );
}
