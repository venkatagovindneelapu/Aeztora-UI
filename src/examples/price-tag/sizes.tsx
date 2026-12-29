import { PriceTag } from "@/components/ui/price-tag";

const rows = [
  { name: "Small", tag: <PriceTag size="sm" value={24} was={32} /> },
  { name: "Default", tag: <PriceTag value={1249.9} note="incl. delivery" /> },
  { name: "Large", tag: <PriceTag size="lg" prefix="From" value={38} /> },
  { name: "Euro", tag: <PriceTag value={64.5} was={86} currency="EUR" locale="de-DE" saving={false} /> },
  { name: "Sold out", tag: <PriceTag muted value={72} note="Back in March" /> },
];

export default function PriceTagSizes() {
  return (
    <dl className="w-full max-w-sm divide-y border-y">
      {rows.map((row) => (
        <div key={row.name} className="grid min-h-14 grid-cols-[6rem_1fr] items-center py-2.5">
          <dt className="text-sm text-muted-foreground">{row.name}</dt>
          <dd>{row.tag}</dd>
        </div>
      ))}
    </dl>
  );
}
