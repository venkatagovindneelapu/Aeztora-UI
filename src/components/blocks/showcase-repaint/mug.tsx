import { cn } from "@/lib/utils"
import { samplePhoto } from "@/lib/sample-photos"

/** The outline of the mug in the photo, with the hole of the handle left open. */
const outline =
  "M434 106C440 82 540 62 672 61C800 61 905 78 908 104L903 300L886 652C850 690 760 706 675 706C590 706 480 690 442 642L438 570C410 572 370 584 325 577C240 562 200 480 198 380C200 290 230 200 290 173C320 162 370 162 408 172L434 167ZM431 250C415 225 385 208 355 209C290 209 234 280 235 385C236 470 290 534 350 533C390 532 420 508 432 488L438 480L433 330Z"

/** A photo of a white mug, cut out and printed over in one flat colour. Its own light and shade stay. */
export function Mug({ id, fill, className }: { id: string; fill: string; className?: string }) {
  return (
    <svg viewBox="185 50 735 690" role="img" aria-label="A stoneware mug with a wide handle" className={cn("overflow-visible", className)}>
      <clipPath id={`mug-${id}`} clipRule="evenodd">
        <path d={outline} clipRule="evenodd" />
      </clipPath>
      <ellipse cx="640" cy="694" rx="262" ry="26" className="fill-background/45 blur-[10px]" />
      <g clipPath={`url(#mug-${id})`} className="isolate">
        <rect x="180" y="40" width="760" height="700" className={fill} />
        {/* Sample photo. Put your own in its place, and draw its outline above. */}
        <image href={samplePhoto("mug")} width="1200" height="900" className="mix-blend-multiply" />
      </g>
    </svg>
  )
}
