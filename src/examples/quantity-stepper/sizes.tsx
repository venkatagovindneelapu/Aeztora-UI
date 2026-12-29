import { QuantityStepper } from "@/components/ui/quantity-stepper";

const rows = [
  { name: "Small", note: "In a cart line", size: "sm", start: 1 },
  { name: "Default", note: "In a form", size: "default", start: 12 },
  { name: "Large", note: "Next to a buy button", size: "lg", start: 2 },
] as const;

export default function QuantityStepperSizes() {
  return (
    <div className="w-full max-w-sm divide-y border-y">
      {rows.map((row) => (
        <div key={row.name} className="flex min-h-14 items-center gap-3 py-2 text-sm">
          <span className="w-16 font-medium">{row.name}</span>
          <span className="text-muted-foreground">{row.note}</span>
          <QuantityStepper size={row.size} defaultValue={row.start} label={`${row.name} quantity`} className="ml-auto" />
        </div>
      ))}
      <div className="flex min-h-14 items-center gap-3 py-2 text-sm">
        <span className="w-16 font-medium">Off</span>
        <span className="text-muted-foreground">While the cart saves</span>
        <QuantityStepper disabled label="Quantity while saving" className="ml-auto" />
      </div>
    </div>
  );
}
