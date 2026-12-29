import { HangingSign } from "@/components/ui/hanging-sign";
import { samplePhoto } from "@/lib/sample-photos";

/** Sample photos. Put your own in their place. */
const pots = [
  { photo: "vase", alt: "A dark blue bottle vase", name: "Ink vase", price: "$71", note: "Last one", swing: 9 },
  { photo: "teapot", alt: "A round teapot in red clay", name: "Red clay pot", price: "$94", note: "New", swing: -6 },
];

export default function HangingSignLabels() {
  return (
    <div className="grid w-full max-w-md grid-cols-2 gap-4">
      {pots.map((pot) => (
        <figure key={pot.name} className="relative">
          <img src={samplePhoto(pot.photo)} alt={pot.alt} className="aspect-3/4 w-full object-cover ring-1 ring-foreground/10" />
          <HangingSign swing={pot.swing} drop={26} signClassName="px-3 py-1.5 text-center" className="absolute! top-0 right-5">
            <span className="block text-[0.625rem] tracking-wide text-muted-foreground uppercase">{pot.note}</span>
            <span className="block font-heading text-lg leading-tight font-semibold tabular-nums">{pot.price}</span>
          </HangingSign>
          <figcaption className="mt-2 text-sm font-medium">{pot.name}</figcaption>
        </figure>
      ))}
    </div>
  );
}
