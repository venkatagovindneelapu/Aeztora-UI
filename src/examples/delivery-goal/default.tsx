"use client";

import * as React from "react";
import { PlusIcon, RotateCcwIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DeliveryGoal } from "@/components/ui/delivery-goal";
import { samplePhoto } from "@/lib/sample-photos";

const extras = [
  { name: "Olive soap", price: 7.5, photo: "soap", alt: "Bars of pale green soap" },
  { name: "Glass jar", price: 9, photo: "jar", alt: "An empty glass jar with a lid" },
  { name: "Linen towel", price: 16, photo: "towel", alt: "Folded linen towels with fringes" },
];

export default function DeliveryGoalDemo() {
  const [total, setTotal] = React.useState(38.5);

  return (
    <div className="w-full max-w-md">
      <DeliveryGoal value={total} goals={[{ at: 60, name: "Free delivery" }]} doneText="Delivery is free" />
      <div className="mt-5 grid grid-cols-3 gap-2">
        {extras.map((item) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setTotal(total + item.price)}
            className="group border bg-card text-left text-xs shadow-raised outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {/* Sample photos. Put your own in their place. */}
            <img src={samplePhoto(item.photo)} alt={item.alt} className="aspect-[4/3] w-full object-cover" />
            <span className="flex items-center p-2 group-hover:bg-muted">
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{item.name}</span>
                <span className="text-muted-foreground">${item.price.toFixed(2)}</span>
              </span>
              <PlusIcon className="size-3.5" />
            </span>
          </button>
        ))}
      </div>
      <Button variant="ghost" size="sm" className="mt-2 -ml-2.5" onClick={() => setTotal(38.5)}>
        <RotateCcwIcon data-icon="inline-start" />
        Start again
      </Button>
    </div>
  );
}
