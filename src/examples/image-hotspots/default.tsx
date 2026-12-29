import { ImageHotspots } from "@/components/ui/image-hotspots";
import { samplePhoto } from "@/lib/sample-photos";

export default function ImageHotspotsDemo() {
  return (
    <ImageHotspots
      className="max-w-lg"
      // Sample photo. Put your own in its place.
      src={samplePhoto("kitchen")}
      alt="A kitchen with grey cupboards, a white worktop and a window over the sink"
      hint="Four things we would do again in this kitchen."
      spots={[
        { x: 38, y: 17, title: "Linen shade, 60 cm", text: "Hung low enough to light the worktop, not the ceiling.", detail: "€189" },
        { x: 53, y: 52, title: "The old window", text: "Kept, sanded and painted. It cost less than a new one." },
        { x: 8, y: 80, title: "Gas hob, five burners", text: "The small one in front does nine meals out of ten.", detail: "€1,240" },
        { x: 84, y: 87, title: "Quartz, 20 mm", text: "Lighter on the cupboards than 30 mm, and it looks sharper.", detail: "€410 / m" },
      ]}
    />
  );
}
