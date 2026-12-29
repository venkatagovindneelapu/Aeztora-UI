import { KenBurns } from "@/components/ui/ken-burns";
import { samplePhoto } from "@/lib/sample-photos";

export default function KenBurnsDemo() {
  return (
    <KenBurns
      aria-label="A week on the west coast"
      className="max-w-2xl"
      // Sample photos. Put your own in their place, and point `to` at what matters.
      slides={[
        { src: samplePhoto("lighthouse"), alt: "A white lighthouse above a rough sea", to: { x: 88, y: 32, zoom: 1.5 } },
        { src: samplePhoto("fjord"), alt: "A fjord between steep green mountains", from: { x: 80, y: 40, zoom: 1.35 }, to: { x: 25, y: 55, zoom: 1.15 } },
        { src: samplePhoto("tide-boats"), alt: "Fishing boats in a small harbour", to: { x: 60, y: 62, zoom: 1.4 } },
        { src: samplePhoto("sail-2"), alt: "A sailing boat on glittering water", from: { x: 45, y: 58, zoom: 1.6 }, to: { x: 50, y: 50, zoom: 1.05 } },
      ]}
    />
  );
}
