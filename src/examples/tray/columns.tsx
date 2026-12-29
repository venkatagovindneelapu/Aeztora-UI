import { Tray, TrayAction, TrayFooter, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

const numbers = [
  { label: "Visits", value: "18,240", change: "Up 6%" },
  { label: "Orders", value: "412", change: "Up 11%" },
  { label: "Average basket", value: "$38.60", change: "Down 2%" },
];

export default function TrayColumns() {
  return (
    <Tray className="w-full max-w-xl">
      <TrayHeader>
        <TrayTitle>Last 7 days</TrayTitle>
        <TrayAction className="text-muted-foreground">8 to 14 June</TrayAction>
      </TrayHeader>
      <div className="grid gap-1 sm:grid-cols-3">
        {numbers.map((number) => (
          <TraySheet key={number.label} className="flex flex-col gap-1">
            <span className="text-muted-foreground">{number.label}</span>
            <span className="text-xl font-semibold tracking-tight tabular-nums">{number.value}</span>
            <span className="text-xs text-muted-foreground">{number.change}</span>
          </TraySheet>
        ))}
      </div>
      <TrayFooter>Changes are against the 7 days before.</TrayFooter>
    </Tray>
  );
}
