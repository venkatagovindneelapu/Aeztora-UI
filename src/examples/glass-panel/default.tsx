import { CloudSunIcon, NavigationIcon, WavesIcon } from "lucide-react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { samplePhoto } from "@/lib/sample-photos";

const readings = [
  { label: "Wind", value: "14 kn", note: "South-west", icon: NavigationIcon },
  { label: "Swell", value: "1.2 m", note: "Every 9 s", icon: WavesIcon },
  { label: "Sky", value: "16 °C", note: "Clearing", icon: CloudSunIcon },
];

export default function GlassPanelDemo() {
  return (
    <div className="relative flex min-h-96 w-full max-w-xl items-end overflow-hidden rounded-xl p-4 sm:p-5">
      {/* Sample photo. Put your own in its place. */}
      <img src={samplePhoto("sail-1")} alt="A sailing boat on calm water in the evening" className="absolute inset-0 size-full object-cover" />
      <GlassPanel className="w-full p-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-heading text-xl font-semibold tracking-tight">Good to sail until 21:40</h3>
          <span className="text-sm tabular-nums">18:05</span>
        </div>
        <dl className="mt-5 grid grid-cols-3 gap-4">
          {readings.map((reading) => (
            <div key={reading.label}>
              <dt className="flex items-center gap-1.5 text-xs">
                <reading.icon aria-hidden className="size-3.5" />
                {reading.label}
              </dt>
              <dd className="mt-1 text-lg font-medium tabular-nums">{reading.value}</dd>
              <dd className="text-xs">{reading.note}</dd>
            </div>
          ))}
        </dl>
      </GlassPanel>
    </div>
  );
}
