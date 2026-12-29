import { Grain } from "@/components/ui/grain";
import { samplePhoto } from "@/lib/sample-photos";

export default function GrainPhoto() {
  return (
    <div className="grid w-full max-w-xl grid-cols-2 gap-3">
      {[
        { label: "As it is", grain: false },
        { label: "With grain", grain: true },
      ].map(({ label, grain }) => (
        <figure key={label}>
          <div className="dark relative overflow-hidden">
            {/* Sample photo. Put your own in its place. */}
            <img src={samplePhoto("dunes")} alt="Red sand dunes in low sun" className="aspect-3/4 w-full object-cover" />
            {grain && <Grain tone="background" blend="overlay" strength={0.55} soft />}
            {grain && <Grain strength={0.14} soft />}
          </div>
          <figcaption className="mt-2 text-sm text-muted-foreground">{label}</figcaption>
        </figure>
      ))}
    </div>
  );
}
