import { FitText } from "@/components/ui/fit-text"

const results = [
  { number: "94%", note: "of parcels left the depot on the day they came in" },
  { number: "146", note: "vans on the road before six in the morning" },
]

export default function FitTextNumbers() {
  return (
    <dl className="flex w-full max-w-sm flex-col gap-6">
      {results.map((result) => (
        <div key={result.number} className="flex flex-col-reverse gap-2 border-t pt-3">
          <dt className="text-sm text-muted-foreground">{result.note}</dt>
          <dd>
            <FitText className="h-28">{result.number}</FitText>
          </dd>
        </div>
      ))}
    </dl>
  )
}
