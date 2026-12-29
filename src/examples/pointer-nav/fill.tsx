"use client";

import * as React from "react";
import { NumberTicker } from "@/components/ui/number-ticker";
import { PointerNav, PointerNavItem } from "@/components/ui/pointer-nav";

const routes = [
  { id: "ferry", name: "Ferry", minutes: 38, price: 6.4 },
  { id: "bridge", name: "Bridge", minutes: 24, price: 11.2 },
  { id: "tunnel", name: "Tunnel", minutes: 17, price: 14.9 },
];

export default function PointerNavFill() {
  const [route, setRoute] = React.useState("bridge");
  const open = routes.find((item) => item.id === route)!;

  return (
    <div className="grid gap-6">
      <PointerNav variant="ink" value={route} onValueChange={setRoute} aria-label="Way across" className="border-b pb-3">
        {routes.map((item) => (
          <PointerNavItem key={item.id} value={item.id} render={<button type="button" />}>
            {item.name}
          </PointerNavItem>
        ))}
      </PointerNav>
      <dl className="grid grid-cols-2 gap-6">
        <div>
          <dt className="text-sm text-muted-foreground">Minutes</dt>
          <dd className="font-heading text-4xl font-semibold tracking-tight">
            <NumberTicker value={open.minutes} />
          </dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">One car</dt>
          <dd className="font-heading text-4xl font-semibold tracking-tight">
            <NumberTicker value={open.price} format={{ style: "currency", currency: "EUR" }} />
          </dd>
        </div>
      </dl>
    </div>
  );
}
