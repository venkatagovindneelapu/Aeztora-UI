import { PlanBadge } from "@/components/ui/plan-badge";

export default function PlanBadgeBilling() {
  return (
    <div className="w-full max-w-md">
      <div className="flex flex-wrap items-center gap-3 border-b pb-4">
        <h3 className="font-heading text-2xl font-semibold tracking-tight">Kestrel Films</h3>
        <PlanBadge size="lg" variant="ink" level={3}>
          Studio
        </PlanBadge>
      </div>
      <dl className="grid grid-cols-2 gap-4 pt-4 text-sm">
        <div>
          <dt className="text-muted-foreground">Next payment</dt>
          <dd className="mt-1 font-medium">$192.00 on 1 July</dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Also in this account</dt>
          <dd className="mt-1.5 flex flex-wrap gap-1.5">
            <PlanBadge size="sm" variant="soft" level={1}>
              Free
            </PlanBadge>
            <PlanBadge size="sm" variant="soft" daysLeft={2}>
              Trial
            </PlanBadge>
          </dd>
        </div>
      </dl>
    </div>
  );
}
