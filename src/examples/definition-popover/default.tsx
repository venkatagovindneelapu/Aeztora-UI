import { Definition, DefinitionProvider, type DefinitionEntry } from "@/components/ui/definition-popover";
import { samplePhoto } from "@/lib/sample-photos";

const words: Record<string, DefinitionEntry> = {
  bloom: {
    word: "Bloom",
    kind: "the first half minute",
    meaning: (
      <>
        Fresh coffee holds gas. A little water lets it out before the real pour, so the rest reaches the <Definition term="bed">bed</Definition> evenly.
      </>
    ),
    extra: <img src={samplePhoto("pour")} alt="Water poured over ground coffee" className="h-28 w-full rounded-lg object-cover" />,
  },
  bed: {
    word: "Bed",
    kind: "in the filter",
    meaning: (
      <>
        The layer of ground coffee. It should lie flat. A hole in it means the water found a short cut, which people call <Definition term="channel">channelling</Definition>.
      </>
    ),
  },
  channel: {
    word: "Channelling",
    kind: "what goes wrong",
    meaning: "Water runs through one narrow path and takes too much from it, and too little from the rest. The cup is bitter and thin at once.",
  },
};

export default function DefinitionPopoverDemo() {
  return (
    <DefinitionProvider words={words}>
      <div className="grid w-full max-w-md gap-2 pt-24">
        <h3 className="font-heading text-2xl font-semibold tracking-tight">Pour in circles</h3>
        <p className="text-base leading-relaxed text-pretty text-muted-foreground">
          Start with 40 grams of water and wait for the <Definition term="bloom" className="text-foreground">bloom</Definition>. Then pour slowly from the middle outwards, and keep the <Definition term="bed" className="text-foreground">bed</Definition> flat until all 300 grams are in.
        </p>
      </div>
    </DefinitionProvider>
  );
}
