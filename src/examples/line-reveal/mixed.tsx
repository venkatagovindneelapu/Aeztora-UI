import { LineReveal } from "@/components/ui/line-reveal"

export default function LineRevealMixed() {
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-[6rem_1fr]">
      <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">What we do</span>
      <LineReveal stagger={0.08} className="text-2xl leading-snug tracking-tight text-muted-foreground">
        We print <strong className="font-medium text-foreground">field guides</strong> for places people walk past.
        Each one is written on foot, checked by someone who lives there, and{" "}
        <a href="#guides" className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground">
          sold at cost
        </a>
        .
      </LineReveal>
    </div>
  )
}
