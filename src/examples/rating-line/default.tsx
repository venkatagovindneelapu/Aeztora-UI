import { Button } from "@/components/ui/button"
import { RatingLine } from "@/components/ui/rating-line"
import { facePhoto } from "@/lib/sample-photos"

const people = ["Sunniva Aas", "Omar Farouk", "Greta Vogt", "Felix Ortner"].map((name) => ({ name, src: facePhoto(name) }))

export default function RatingLineDemo() {
  return (
    <div className="flex max-w-md flex-col items-start gap-5">
      <h2 className="font-heading text-3xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-4xl">
        Learn to sail before the summer is over
      </h2>
      <Button size="lg">Find a course near you</Button>
      <RatingLine people={people} value={4.8} render={<a href="#reviews" />}>
        from 1,264 students
      </RatingLine>
    </div>
  )
}
