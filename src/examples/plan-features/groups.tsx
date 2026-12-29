"use client";

import { PlanFeature, PlanFeatures } from "@/components/ui/plan-features";

export default function PlanFeaturesGroups() {
  return (
    <div className="grid w-full max-w-md gap-6">
      <PlanFeatures heading="Storage" multiple>
        <PlanFeature
          amount="2 TB"
          explanation={
            <>
              Shared by the whole team. A wedding of 3,000 raw photos takes about 90 GB, so this holds <b>22 weddings</b>.
            </>
          }
        >
          Original files
        </PlanFeature>
        <PlanFeature amount="30 days" explanation="Deleted files wait here before they are gone for good.">
          Bin
        </PlanFeature>
      </PlanFeatures>
      <PlanFeatures heading="Sending work to clients" multiple>
        <PlanFeature amount="No limit" explanation="A page with your name on it. Clients mark favourites without an account.">
          Galleries
        </PlanFeature>
        <PlanFeature amount="100 a month">Full-size downloads</PlanFeature>
      </PlanFeatures>
    </div>
  );
}
