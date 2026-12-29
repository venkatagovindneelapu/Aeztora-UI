import { RatingLine } from "@/components/ui/rating-line"

const sources = [
  { name: "Guests", value: 4.6, max: 5, count: "2,108 stays" },
  { name: "Hosts", value: 3.3, max: 5, count: "419 hosts" },
  { name: "Travel guide", value: 8.7, max: 10, count: "2026 edition" },
]

export default function RatingLineScores() {
  return (
    <dl className="w-full max-w-sm divide-y border-y">
      {sources.map((source) => (
        <div key={source.name} className="flex items-center justify-between gap-4 py-3">
          <dt className="text-sm font-medium">{source.name}</dt>
          <dd>
            <RatingLine value={source.value} max={source.max}>
              {source.count}
            </RatingLine>
          </dd>
        </div>
      ))}
    </dl>
  )
}
