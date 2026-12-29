import { CropIcon, EraserIcon, SunIcon, TypeIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HintDot } from "@/components/ui/hint-dot";
import { samplePhoto } from "@/lib/sample-photos";

export default function HintDotDemo() {
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-xl bg-card shadow-raised ring-1 ring-foreground/10">
      <div className="flex items-center gap-1 border-b p-2">
        <Button variant="ghost" size="icon" aria-label="Crop"><CropIcon /></Button>
        <Button variant="ghost" size="icon" aria-label="Light"><SunIcon /></Button>
        <HintDot
          title="Wipe things out of a photo"
          description="Paint over a sign, a cable or a stranger. What was behind it is filled in."
          align="start"
        >
          <Button variant="secondary" size="icon" aria-label="Eraser"><EraserIcon /></Button>
        </HintDot>
        <Button variant="ghost" size="icon" aria-label="Text"><TypeIcon /></Button>
        <Button size="sm" className="ml-auto">Save</Button>
      </div>
      <img src={samplePhoto("beach-path")} alt="A path through the dunes to the sea" className="aspect-16/9 w-full object-cover" />
    </div>
  );
}
