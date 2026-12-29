import { Button } from "@/components/ui/button"
import { MiniLoader } from "@/components/ui/mini-loader"

const rows = [
  { name: "Autumn catalogue", what: "Rendering 48 pages", variant: "stack" as const },
  { name: "Voice memo, 3 min", what: "Listening", variant: "bars" as const },
  { name: "Delivery routes", what: "Finding the shortest way", variant: "orbit" as const },
]

export default function MiniLoaderInUse() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4 text-sm">
      <ul className="divide-y rounded-xl bg-card shadow-raised ring-1 ring-foreground/10">
        {rows.map((row) => (
          <li key={row.name} className="flex items-center gap-3 p-3">
            <span className="flex size-9 items-center justify-center rounded-lg bg-muted ring-1 ring-foreground/10 ring-inset">
              <MiniLoader variant={row.variant} label="" />
            </span>
            <span className="min-w-0">
              <span className="block font-medium">{row.name}</span>
              <span className="block text-muted-foreground">{row.what}</span>
            </span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2">
        <Button>
          <MiniLoader variant="dots" label="" /> Sending
        </Button>
        <Button variant="outline">
          <MiniLoader variant="wave" label="" /> Sorting
        </Button>
        <Button variant="secondary">
          <MiniLoader variant="snake" label="" /> Checking
        </Button>
      </div>
    </div>
  )
}
