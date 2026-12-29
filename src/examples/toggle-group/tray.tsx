import { ColumnsIcon, LayoutGridIcon, ListIcon } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export default function ToggleGroupTray() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ToggleGroup variant="tray" required defaultValue={["board"]} aria-label="Project view">
        <ToggleGroupItem value="list">
          <ListIcon data-icon="inline-start" />
          List
        </ToggleGroupItem>
        <ToggleGroupItem value="board">
          <ColumnsIcon data-icon="inline-start" />
          Board
        </ToggleGroupItem>
        <ToggleGroupItem value="gallery">
          <LayoutGridIcon data-icon="inline-start" />
          Gallery
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
