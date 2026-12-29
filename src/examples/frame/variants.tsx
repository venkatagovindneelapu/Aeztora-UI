import { Frame } from "@/components/ui/frame";

const variants = ["plus", "bracket", "crop", "handles"] as const;

export default function FrameVariants() {
  return (
    <div className="grid w-full max-w-xl grid-cols-2 gap-8 p-4 sm:gap-10">
      {variants.map((variant) => (
        <Frame key={variant} variant={variant} className="flex h-24 items-center justify-center">
          <span className="font-mono text-xs text-muted-foreground">{variant}</span>
        </Frame>
      ))}
    </div>
  );
}
