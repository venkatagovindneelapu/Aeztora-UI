import { GlassPanel } from "@/components/ui/glass-panel";
import { samplePhoto } from "@/lib/sample-photos";

const levels = [
  { clarity: "clear", title: "Clear", text: "A few large words" },
  { clarity: "soft", title: "Soft", text: "Captions and controls" },
  { clarity: "solid", title: "Solid", text: "Small text and forms" },
] as const;

export default function GlassPanelClarity() {
  return (
    <div className="relative grid w-full max-w-xl gap-3 overflow-hidden rounded-xl p-4 sm:grid-cols-3 sm:pt-40">
      {/* Sample photo. Put your own in its place. */}
      <img src={samplePhoto("house-3")} alt="A snowy mountain village at dusk with its lights on" className="absolute inset-0 size-full object-cover" />
      {levels.map((level) => (
        <GlassPanel key={level.clarity} clarity={level.clarity} className="p-4">
          <p className="text-lg font-semibold">{level.title}</p>
          <p className="text-sm">{level.text}</p>
        </GlassPanel>
      ))}
    </div>
  );
}
