import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const facts = [
  ["Customer", "Lena Hartwig"],
  ["Ships to", "Leipzig, Germany"],
  ["Carrier", "DHL, 2 days"],
];
const items = [
  ["Linen apron, olive", 1, "€38.00"],
  ["Oak spoon set", 2, "€27.00"],
  ["Tea towel, striped", 4, "€32.00"],
];

export default function SheetFloating() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="outline" />}>Open order 4821</SheetTrigger>
      <SheetContent variant="floating">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            Order 4821 <Badge variant="secondary">Packed</Badge>
          </SheetTitle>
          <SheetDescription>Placed on 3 November at 09:14</SheetDescription>
        </SheetHeader>
        <SheetBody className="flex flex-col gap-5">
          <dl className="grid grid-cols-[6rem_1fr] gap-y-2">
            {facts.map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="text-muted-foreground">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <ul className="divide-y rounded-lg border">
            {items.map(([name, count, price]) => (
              <li key={name} className="flex items-center gap-3 px-3 py-2.5">
                <span className="min-w-0 flex-1 truncate">{name}</span>
                <span className="text-muted-foreground tabular-nums">× {count}</span>
                <span className="w-14 text-right tabular-nums">{price}</span>
              </li>
            ))}
            <li className="flex justify-between bg-muted/50 px-3 py-2.5 font-medium">
              Total <span className="tabular-nums">€97.00</span>
            </li>
          </ul>
        </SheetBody>
        <SheetFooter>
          <Button>Print shipping label</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
