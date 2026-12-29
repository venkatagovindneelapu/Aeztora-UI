import { ScrollCue } from "@/components/ui/scroll-cue"

export default function ScrollCueVariants() {
  return (
    <div className="grid w-full max-w-md grid-cols-3 divide-x border-y">
      <div className="flex h-44 items-end justify-center pb-5">
        <ScrollCue hideAfter={false}>Scroll</ScrollCue>
      </div>
      <div className="flex h-44 items-end justify-center pb-5">
        <ScrollCue variant="mouse" hideAfter={false} className="text-muted-foreground hover:text-foreground">
          The story
        </ScrollCue>
      </div>
      <div className="flex h-44 items-end justify-center pb-5">
        <ScrollCue variant="arrow" hideAfter={false}>Five rooms</ScrollCue>
      </div>
    </div>
  )
}
