import { Pattern } from "@/components/ui/pattern";

const variants = ["grid", "dots", "crosses", "diagonal", "lines"] as const;

export default function PatternVariants() {
  return (
    <div className="grid w-full max-w-xl grid-cols-2 gap-3 sm:grid-cols-3">
      {variants.map((variant) => (
        <figure key={variant} className="flex flex-col gap-2">
          <div className="relative h-28 rounded-lg border">
            <Pattern variant={variant} />
          </div>
          <figcaption className="font-mono text-xs text-muted-foreground">{variant}</figcaption>
        </figure>
      ))}
      <figure className="flex flex-col gap-2">
        <div className="relative h-28 rounded-lg border">
          <Pattern variant="grid" size={12} className="text-brand/20 dark:text-brand/30" />
        </div>
        <figcaption className="font-mono text-xs text-muted-foreground">grid, size 12</figcaption>
      </figure>
    </div>
  );
}
