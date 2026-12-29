import { PhotoText } from "@/components/ui/photo-text"
import { samplePhoto } from "@/lib/sample-photos"

export default function PhotoTextNumber() {
  return (
    <div className="@container w-full max-w-lg text-center">
      <p className="text-sm text-muted-foreground">Metres climbed by our members this spring</p>
      <p>
        <PhotoText src={samplePhoto("wave")} className="mt-3 text-[21cqw] tabular-nums brightness-90 dark:brightness-140">
          412,860
        </PhotoText>
      </p>
      <p className="mt-3 text-sm">
        That is almost <span className="font-medium">47 times</span> the highest mountain on earth.
      </p>
    </div>
  )
}
