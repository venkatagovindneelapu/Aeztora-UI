import { cn } from "@/lib/utils"
import { facePhoto } from "@/lib/sample-photos"

/** The person who rings. People pick up sooner when they know the face and the number. */
export function Caller({ ringing, line }: { ringing: boolean; line: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="relative size-16 shrink-0">
        {ringing ? <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-success/40 [animation-duration:1.6s] motion-reduce:hidden" /> : null}
        {/* Sample portrait. Put your own in its place. */}
        <img src={facePhoto("Bram")} alt="" className={cn("relative size-16 rounded-full object-cover ring-2 ring-offset-2 ring-offset-background", ringing ? "ring-success" : "ring-border")} />
      </span>
      <div>
        <p className="font-medium">Bram Oudekerk, heating engineer</p>
        <p aria-live="polite" className="text-muted-foreground">
          {line}
        </p>
      </div>
    </div>
  )
}
