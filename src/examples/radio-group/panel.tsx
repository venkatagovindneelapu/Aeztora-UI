"use client";

import * as React from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tray, TrayFooter, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

const deliveries = [
  { value: "pickup", label: "Collect from the shop", when: "Today after 16:00", price: "Free" },
  { value: "standard", label: "Standard", when: "Thursday 14 January", price: "£3.50" },
  { value: "courier", label: "Courier", when: "Tomorrow before noon", price: "£9.00" },
];

export default function RadioGroupPanel() {
  const [value, setValue] = React.useState("standard");
  const chosen = deliveries.find((delivery) => delivery.value === value);

  return (
    <Tray className="w-full max-w-sm">
      <TrayHeader>
        <TrayTitle id="delivery">Delivery</TrayTitle>
      </TrayHeader>
      <TraySheet className="p-0">
        <RadioGroup
          value={value}
          onValueChange={setValue}
          aria-labelledby="delivery"
          className="gap-0 divide-y"
        >
          {deliveries.map((delivery) => (
            <label key={delivery.value} className="flex items-start gap-3 px-3 py-2.5">
              <RadioGroupItem value={delivery.value} className="mt-0.5" />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="font-medium">{delivery.label}</span>
                <span className="text-muted-foreground">{delivery.when}</span>
              </span>
              <span className="tabular-nums">{delivery.price}</span>
            </label>
          ))}
        </RadioGroup>
      </TraySheet>
      <TrayFooter>Arrives: {chosen?.when}</TrayFooter>
    </Tray>
  );
}
