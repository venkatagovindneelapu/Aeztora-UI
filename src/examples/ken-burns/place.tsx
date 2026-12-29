import { KenBurns } from "@/components/ui/ken-burns";
import { samplePhoto } from "@/lib/sample-photos";

function Place({ name, note }: { name: string; note: string }) {
  return (
    <div className="absolute top-3 left-3 max-w-56 rounded-md bg-background px-3 py-2">
      <p className="font-heading font-semibold tracking-tight">{name}</p>
      <p className="text-xs leading-5 text-muted-foreground">{note}</p>
    </div>
  );
}

export default function KenBurnsPlaces() {
  return (
    <KenBurns
      aria-label="Rooms in the house"
      className="aspect-4/3 max-w-md"
      seconds={5}
      // Sample photos. Put your own in their place.
      slides={[
        { src: samplePhoto("living-room"), alt: "A white living room with tall windows", content: <Place name="Garden room" note="Morning sun until eleven" /> },
        { src: samplePhoto("lamp-evening"), alt: "A desk lamp on a shelf in warm light", content: <Place name="The study" note="Two desks and a door that shuts" /> },
        { src: samplePhoto("garden-before"), alt: "A garden path through wild flowers", content: <Place name="Back garden" note="Faces south, 240 square metres" /> },
      ]}
    />
  );
}
