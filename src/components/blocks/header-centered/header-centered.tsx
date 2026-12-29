import { Cover } from "./cover"
import { cn } from "@/lib/utils"
import { Masthead } from "./masthead"

export function HeaderCentered({ sample }: {
  /** Set to "none" to leave out the sample page and keep only the header. */
  sample?: "none"
}) {
  return (
    <div className={cn("w-full bg-background text-foreground", sample !== "none" && "min-h-svh")}>
      <Masthead />
      {/* Only here so the header has a page under it. Put your own in its place. */}
      {sample === "none" ? null : <Cover />}
    </div>
  )
}
