import { Pattern } from "@/components/ui/pattern";

const fades = ["edges", "top", "bottom", "left", "right", "none"] as const;

export default function PatternFades() {
  return (
    <div className="grid w-full max-w-xl grid-cols-2 gap-3 sm:grid-cols-3">
      {fades.map((fade) => (
        <figure key={fade} className="flex flex-col gap-2">
          <div className="relative h-28 rounded-lg border">
            <Pattern variant="dots" size={10} fade={fade} className="text-foreground/30" />
          </div>
          <figcaption className="font-mono text-xs text-muted-foreground">{fade}</figcaption>
        </figure>
      ))}
    </div>
  );
}
