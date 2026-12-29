import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react";
import { Toggle } from "@/components/ui/toggle";

export default function ToggleDemo() {
  return (
    <div className="flex items-center gap-1">
      <Toggle size="icon" aria-label="Bold" defaultPressed>
        <BoldIcon />
      </Toggle>
      <Toggle size="icon" aria-label="Italic">
        <ItalicIcon />
      </Toggle>
      <Toggle size="icon" aria-label="Underline">
        <UnderlineIcon />
      </Toggle>
    </div>
  );
}
