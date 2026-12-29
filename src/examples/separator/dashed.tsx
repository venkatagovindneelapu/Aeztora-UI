import { Separator } from "@/components/ui/separator";

export default function SeparatorDashed() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2 text-sm tabular-nums">
      <div className="flex justify-between">
        <span className="text-muted-foreground">2 adult tickets</span>
        <span>$36.00</span>
      </div>
      <div className="flex justify-between">
        <span className="text-muted-foreground">Booking fee</span>
        <span>$1.50</span>
      </div>
      <Separator variant="dashed" className="my-1" />
      <div className="flex justify-between font-medium">
        <span>Total</span>
        <span>$37.50</span>
      </div>
    </div>
  );
}
