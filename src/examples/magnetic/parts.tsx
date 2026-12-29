import { PlayIcon } from "lucide-react";
import { Magnetic, MagneticPart } from "@/components/ui/magnetic";

export default function MagneticParts() {
  return (
    <Magnetic reach={40} strength={0.25}>
      <button type="button" className="flex size-36 cursor-pointer items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-floating outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        <MagneticPart depth={0.6} className="flex-col text-sm font-medium">
          <PlayIcon aria-hidden className="size-6 fill-current" />
          Watch, 1:40
        </MagneticPart>
      </button>
    </Magnetic>
  );
}
