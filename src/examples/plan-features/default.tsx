"use client";

import { PlanFeature, PlanFeatures } from "@/components/ui/plan-features";

export default function PlanFeaturesDemo() {
  return (
    <PlanFeatures heading="Everything in Solo, plus" defaultValue={["history"]} className="max-w-sm">
      <PlanFeature
        value="history"
        amount="90 days"
        explanation="Open any page as it was on a day in the last 90 and bring it back. Solo keeps 7 days."
      >
        Page history
      </PlanFeature>
      <PlanFeature
        value="guests"
        amount="25"
        explanation="People from outside who see only the pages you share with them. They do not count as a paid seat."
      >
        Guests
      </PlanFeature>
      <PlanFeature
        value="review"
        explanation="Send a draft to someone and the page stays closed for changes until they say yes."
      >
        Review before publishing
      </PlanFeature>
      <PlanFeature>Your own web address</PlanFeature>
    </PlanFeatures>
  );
}
