"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { StockMeter } from "@/components/ui/stock-meter";
import { samplePhoto } from "@/lib/sample-photos";

export default function StockMeterDemo() {
  const [left, setLeft] = React.useState(7);

  return (
    <div className="w-full max-w-sm">
      <div className="mb-5 flex items-center gap-3">
        {/* Sample photo. Put your own in its place. */}
        <img src={samplePhoto("speckled-mug")} alt="A speckled stoneware cup without a handle" className="size-14 object-cover ring-1 ring-foreground/10" />
        <div className="min-w-0 flex-1 text-sm">
          <p className="font-medium">Speckled cup</p>
          <p className="text-muted-foreground">Kiln firing no. 12, $32</p>
        </div>
        <Button variant={left ? "default" : "outline"} onClick={() => setLeft(left ? left - 1 : 24)}>
          {left ? "Buy one" : "Fire again"}
        </Button>
      </div>
      <StockMeter left={left} total={24} note="of 24 in this firing" />
    </div>
  );
}
