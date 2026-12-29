import { BillingSwitch } from "@/components/ui/billing-switch";

const periods = [
  { value: "monthly", label: "Monthly", months: 1, price: 40 },
  { value: "quarterly", label: "Quarterly", months: 3, price: 102 },
  { value: "yearly", label: "Yearly", months: 12, price: 360 },
];

export default function BillingSwitchPeriods() {
  return (
    <div className="grid w-full max-w-md gap-4">
      <div>
        <h3 className="font-heading text-xl font-semibold tracking-tight">How do you want to pay?</h3>
        <p className="mt-1 text-sm text-muted-foreground">You can change this at every renewal.</p>
      </div>
      <BillingSwitch periods={periods} defaultValue="quarterly" />
    </div>
  );
}
