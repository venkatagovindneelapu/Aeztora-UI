import { DeliveryGoal } from "@/components/ui/delivery-goal";
import { samplePhoto } from "@/lib/sample-photos";

export default function DeliveryGoalSlim() {
  return (
    <div className="w-full max-w-xs border bg-card shadow-floating">
      <DeliveryGoal variant="slim" value={42} goals={[{ at: 60, name: "Free delivery" }]} />
      <div className="flex items-center gap-3 p-3 text-sm">
        <img src={samplePhoto("teapot")} alt="A small clay teapot on a wooden tray" className="size-14 object-cover" />
        <div className="flex-1">
          <p className="font-medium">Clay teapot</p>
          <p className="text-muted-foreground">180 ml</p>
        </div>
        <span className="tabular-nums">$42.00</span>
      </div>
      <DeliveryGoal variant="slim" value={74} goals={[{ at: 60, name: "Free delivery" }]} doneText="Your delivery is free" className="border-t border-b-0" />
    </div>
  );
}
