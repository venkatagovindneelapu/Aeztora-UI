import { Sparkline } from "@/components/ui/sparkline";
import { Tray, TrayAction, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

const metrics = [
  { name: "Visitors", value: "24,918", change: "+12%", data: [31, 34, 30, 38, 41, 37, 44, 48, 46, 52, 57, 61] },
  { name: "Trials started", value: "386", change: "+4%", data: [22, 26, 24, 23, 28, 27, 25, 29, 31, 28, 30, 29] },
  { name: "Refunds", value: "14", change: "−31%", data: [19, 21, 18, 20, 17, 18, 14, 15, 12, 13, 10, 9] },
];

export default function SparklineDemo() {
  return (
    <Tray className="w-full max-w-md">
      <TrayHeader>
        <TrayTitle>Overview</TrayTitle>
        <TrayAction className="text-xs text-muted-foreground">Last 12 weeks</TrayAction>
      </TrayHeader>
      <TraySheet className="divide-y py-0">
        {metrics.map((metric) => (
          <div key={metric.name} className="flex h-14 items-center gap-4">
            <span className="min-w-0 flex-1 truncate">{metric.name}</span>
            <Sparkline label={metric.name} data={metric.data} showEnd className="h-7" />
            <span className="w-16 text-right">
              <span className="block font-medium tabular-nums">{metric.value}</span>
              <span className="block text-xs text-muted-foreground tabular-nums">{metric.change}</span>
            </span>
          </div>
        ))}
      </TraySheet>
    </Tray>
  );
}
