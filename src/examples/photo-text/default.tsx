import { PhotoText } from "@/components/ui/photo-text"
import { samplePhoto } from "@/lib/sample-photos"

const facts = [
  { what: "Walk", value: "4 days, 46 km" },
  { what: "Group", value: "Up to 8" },
  { what: "From", value: "$640" },
]

export default function PhotoTextDemo() {
  return (
    <div className="@container w-full max-w-xl">
      <h2>
        {/* Sample photo. Put your own in its place. */}
        <PhotoText src={samplePhoto("dunes")} drift="pointer" className="text-[31cqw] leading-[0.85]">
          Dunes
        </PhotoText>
      </h2>
      <dl className="mt-6 grid grid-cols-3 border-t">
        {facts.map((fact) => (
          <div key={fact.what} className="pt-3">
            <dt className="text-xs text-muted-foreground">{fact.what}</dt>
            <dd className="mt-0.5 text-sm font-medium tabular-nums">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
