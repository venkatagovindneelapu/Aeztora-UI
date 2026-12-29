"use client";

import * as React from "react";
import { MinusIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NumberTicker } from "@/components/ui/number-ticker";

const PRICE = 12;

export default function NumberTickerStepper() {
  const [seats, setSeats] = React.useState(9);

  return (
    <div className="flex w-full max-w-sm items-center justify-between gap-4 rounded-xl border p-3 pl-4 text-sm">
      <div>
        <p className="font-medium">Seats</p>
        <p className="text-muted-foreground">
          <NumberTicker value={seats * PRICE} format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }} />{" "}
          a month
        </p>
      </div>
      <div className="flex items-center gap-1">
        <Button variant="outline" size="icon" aria-label="Remove a seat" disabled={seats === 1} onClick={() => setSeats(seats - 1)}>
          <MinusIcon />
        </Button>
        <span className="flex w-10 justify-center font-medium">
          <NumberTicker value={seats} duration={0.35} />
        </span>
        <Button variant="outline" size="icon" aria-label="Add a seat" onClick={() => setSeats(seats + 1)}>
          <PlusIcon />
        </Button>
      </div>
    </div>
  );
}
