"use client";

import { BoxPlot } from "@/components/ui/box-plot";
import { Tray, TrayAction, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

// Days between an order and the knock on the door, one number per parcel.
const parcels = [
  { name: "Lisbon", values: [1, 2, 2, 2, 3, 3, 3, 3, 4, 4, 5, 9] },
  { name: "Ghent", values: [2, 3, 3, 4, 4, 4, 5, 5, 5, 6, 6, 7] },
  { name: "Oslo", values: [3, 4, 5, 5, 6, 6, 7, 7, 8, 9, 10, 15] },
  { name: "Valletta", values: [4, 6, 7, 7, 8, 9, 9, 10, 11, 12, 13, 14] },
  { name: "Porto", values: [1, 1, 2, 2, 2, 2, 3, 3, 3, 4, 4, 5] },
];

export default function BoxPlotDemo() {
  return (
    <Tray className="w-full max-w-2xl">
      <TrayHeader>
        <TrayTitle>Days until delivery</TrayTitle>
        <TrayAction className="text-xs text-muted-foreground">Point at a city to compare</TrayAction>
      </TrayHeader>
      <TraySheet>
        <BoxPlot
          label="Days until delivery per city"
          data={parcels}
          formatValue={(value) => `${Number(value.toFixed(1))} d`}
        />
      </TraySheet>
    </Tray>
  );
}
