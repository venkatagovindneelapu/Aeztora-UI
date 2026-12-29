import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

/** Sample photos. Put your own in their place. */
const photos = {
  tide: "low-tide",
  pressure: "barometer",
  moon: "moon",
  swell: "wave",
  twelfths: "tide-boats",
  wind: "windsock",
  buoy: "buoy",
  contours: "coast",
  berths: "marina",
  hull: "hull",
  lights: "lighthouse-night",
}

export type CoverName = keyof typeof photos

export function Cover({ name, className }: { name: CoverName; className?: string }) {
  return <img src={samplePhoto(photos[name])} alt="" className={cn("size-full object-cover", className)} />
}
