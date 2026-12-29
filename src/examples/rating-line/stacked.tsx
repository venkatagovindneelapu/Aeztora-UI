import { RatingLine } from "@/components/ui/rating-line"
import { facePhoto } from "@/lib/sample-photos"

const people = ["Adaeze Obi", "Rui Martins", "Hedda Lie", "Kenji Arai", "Imogen Hart"].map((name) => ({ name, src: facePhoto(name) }))

export default function RatingLineStacked() {
  return (
    <div className="w-full max-w-sm border-y py-6 text-center">
      <RatingLine layout="stacked" people={people} value={4.9}>
        in 380 reviews
      </RatingLine>
      <p className="mt-4 text-sm text-balance text-muted-foreground">Asked by email two weeks after every stay. We show all of them, also the bad ones.</p>
    </div>
  )
}
