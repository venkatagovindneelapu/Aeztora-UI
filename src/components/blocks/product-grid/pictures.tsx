import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

/** Sample photos. Put your own in their place. */
const photos = {
  kettle: "kettle",
  mug: "mug",
  bowl: "bowl",
  teapot: "teapot",
  knife: "knife",
  jar: "jar",
  pan: "pan",
  plate: "plate",
  mill: "mill",
  pitcher: "pitcher",
  board: "board",
  towel: "towel",
}

export type Picture = keyof typeof photos

export function ProductPicture({ id, className }: { id: Picture; className?: string }) {
  return <img src={samplePhoto(photos[id])} alt="" loading="lazy" className={cn("aspect-4/3 w-full bg-muted object-cover transition-opacity", className)} />
}
