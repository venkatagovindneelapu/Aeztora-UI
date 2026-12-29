import { ScrollBelt } from "@/components/ui/scroll-belt";
import { samplePhoto } from "@/lib/sample-photos";

/** Sample photos. Put your own in their place. */
const top = [
  { photo: "bowl", name: "Oat bowl", price: "$38" },
  { photo: "speckled-mug", name: "Beach mug", price: "$24" },
  { photo: "pitcher", name: "Dot pitcher", price: "$56" },
  { photo: "vase", name: "Ink vase", price: "$71" },
];
const bottom = [
  { photo: "teapot", name: "Red clay pot", price: "$94" },
  { photo: "plate", name: "Slate plate", price: "$29" },
  { photo: "tins", name: "Tea tins", price: "$18" },
  { photo: "mug", name: "Plain mug", price: "$16" },
];

function Row({ items, reverse }: { items: typeof top; reverse?: boolean }) {
  return (
    <ScrollBelt drift={0} push={1} reverse={reverse}>
      {items.map((item) => (
        <figure key={item.name} className="mr-3 w-44 border bg-card">
          <img src={samplePhoto(item.photo)} alt={item.name} draggable={false} className="aspect-4/3 w-full object-cover" />
          <figcaption className="flex justify-between px-3 py-2 text-sm"><span>{item.name}</span><span className="text-muted-foreground tabular-nums">{item.price}</span></figcaption>
        </figure>
      ))}
    </ScrollBelt>
  );
}

export default function ScrollBeltStill() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <Row items={top} />
      <Row items={bottom} reverse />
    </div>
  );
}
