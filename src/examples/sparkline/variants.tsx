import { Sparkline } from "@/components/ui/sparkline";

const data = [12, 18, 15, 22, 19, 27, 24, 31, 28, 36, 33, 41];

export default function SparklineVariants() {
  return (
    <div className="grid w-full max-w-md gap-6 text-xs text-muted-foreground sm:grid-cols-3">
      <div className="grid gap-2">
        <Sparkline data={data} label="Line" className="h-10 w-full" />
        Line
      </div>
      <div className="grid gap-2">
        <Sparkline data={data} label="Area" variant="area" className="h-10 w-full" />
        Area
      </div>
      <div className="grid gap-2">
        <Sparkline data={data} label="Bars" variant="bar" showEnd className="h-10 w-full" />
        Bars, last one marked
      </div>
    </div>
  );
}
