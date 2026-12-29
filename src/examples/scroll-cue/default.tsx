import { ScrollCue } from "@/components/ui/scroll-cue"
import { samplePhoto } from "@/lib/sample-photos"

const huts = [
  { name: "Nordre hut", height: "1,120 m", beds: "14 beds" },
  { name: "Glacier hut", height: "1,480 m", beds: "22 beds" },
  { name: "Lake cabin", height: "640 m", beds: "8 beds" },
]

export default function ScrollCueDemo() {
  return (
    <div tabIndex={0} role="region" aria-label="Mountain huts" className="relative h-80 w-full max-w-lg overflow-y-auto rounded-xl border bg-card outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
      <div className="dark relative flex h-full flex-col items-center justify-between overflow-hidden p-6 text-center text-foreground">
        {/* Sample photo. Put your own in its place. */}
        <img src={samplePhoto("lake")} alt="" className="absolute inset-0 size-full object-cover brightness-50" />
        <h2 className="relative mt-8 max-w-xs font-heading text-4xl leading-[1.05] font-semibold tracking-tight">Sleep where the path ends</h2>
        <ScrollCue className="relative">See the huts</ScrollCue>
      </div>
      <ul className="divide-y px-6 py-3">
        {huts.map((hut) => (
          <li key={hut.name} className="flex items-center gap-4 py-4 text-sm">
            <span className="flex-1 font-medium">{hut.name}</span>
            <span className="text-muted-foreground tabular-nums">{hut.height}</span>
            <span className="w-16 text-right text-muted-foreground tabular-nums">{hut.beds}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
