import { MiniLoader, miniLoaderVariants } from "@/components/ui/mini-loader"

export default function MiniLoaderDemo() {
  return (
    <ul className="grid w-full max-w-md grid-cols-4 gap-px overflow-hidden rounded-xl bg-border shadow-raised ring-1 ring-border">
      {miniLoaderVariants.map((variant) => (
        <li key={variant} className="flex flex-col items-center gap-3 bg-card pt-6 pb-3">
          <MiniLoader variant={variant} label={`Loading, ${variant}`} className="size-8" />
          <span className="font-mono text-xs text-muted-foreground">{variant}</span>
        </li>
      ))}
    </ul>
  )
}
