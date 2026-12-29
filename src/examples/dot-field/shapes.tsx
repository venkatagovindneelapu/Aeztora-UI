import { DotField } from "@/components/ui/dot-field";

const ways = [
  { react: "push", label: "Push" },
  { react: "pull", label: "Pull" },
  { react: "light", label: "Light" },
] as const;

export default function DotFieldWays() {
  return (
    <div className="grid w-full max-w-xl gap-3 sm:grid-cols-3">
      {ways.map(({ react, label }) => (
        <div key={react} className="relative h-52 overflow-hidden rounded-xl border bg-card">
          <DotField react={react} gap={12} reach={90} wave={0.7} start={2} />
          <span className="absolute bottom-0 left-0 border-t border-r bg-card px-3 py-2 text-sm font-medium">{label}</span>
        </div>
      ))}
    </div>
  );
}
