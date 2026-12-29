"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { PlanFeature, PlanFeatures } from "@/components/ui/plan-features";
import { Tray, TrayAction, TrayDescription, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

export default function PlanFeaturesNext() {
  const [upgraded, setUpgraded] = React.useState(false);

  return (
    <Tray className="w-full max-w-sm">
      <TrayHeader>
        <TrayTitle>{upgraded ? "Crew plan" : "Solo plan"}</TrayTitle>
        <TrayDescription>{upgraded ? "$32 a month" : "$12 a month"}</TrayDescription>
        <TrayAction>
          <Button size="sm" variant={upgraded ? "ghost" : "default"} onClick={() => setUpgraded(!upgraded)}>
            {upgraded ? "Go back to Solo" : "Try Crew"}
          </Button>
        </TrayAction>
      </TrayHeader>
      <TraySheet className="py-0 [&_[data-slot=plan-feature]:last-child]:border-b-0">
        <PlanFeatures>
          <PlanFeature amount={upgraded ? "40" : "5"} explanation="Routes you can keep on the map at the same time.">
            Saved routes
          </PlanFeature>
          <PlanFeature included={upgraded} explanation="See where every van is, a few seconds behind.">
            Live position
          </PlanFeature>
          <PlanFeature included={upgraded} explanation="Drivers take a photo at the door and it lands on the order.">
            Proof of delivery
          </PlanFeature>
        </PlanFeatures>
      </TraySheet>
    </Tray>
  );
}
