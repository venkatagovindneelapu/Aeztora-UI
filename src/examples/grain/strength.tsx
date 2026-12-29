import { Grain } from "@/components/ui/grain";

const steps = [0.08, 0.16, 0.24, 0.36];

export default function GrainStrength() {
  return (
    <div className="grid w-full max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
      {steps.map((strength) => (
        <div key={strength} className="relative flex h-40 items-end overflow-hidden rounded-xl border bg-muted p-3">
          <Grain strength={strength} />
          <span className="relative font-mono text-sm tabular-nums">{strength}</span>
        </div>
      ))}
    </div>
  );
}
