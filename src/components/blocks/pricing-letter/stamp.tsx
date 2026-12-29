import { NumberTicker } from "@/components/ui/number-ticker"

/** A postage stamp. Its value is what the reader would pay. */
export function Stamp({ value, photo, period }: { value: number; photo: string; period: string }) {
  return (
    <div className="relative w-32 shrink-0 rotate-2 text-foreground sm:w-40">
      {/* The perforated edge: dots in the colour of the letter bite into every side. */}
      <div className="relative bg-secondary p-3 dark:bg-foreground dark:text-background">
        <svg aria-hidden className="absolute inset-0 size-full overflow-visible">
          <rect width="100%" height="100%" fill="none" strokeWidth="7" strokeLinecap="round" strokeDasharray="0 11" className="stroke-card" />
        </svg>
        <div className="relative aspect-[4/5] overflow-hidden">
          <img src={photo} alt="A lighthouse on a dark coast" className="absolute inset-0 size-full object-cover object-[78%_50%]" />
        </div>
        <div className="flex items-baseline justify-between gap-2 pt-2">
          <NumberTicker
            value={value}
            format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
            className="font-heading text-2xl leading-none font-semibold tracking-tight"
          />
          <span className="text-xs opacity-75">{period}</span>
        </div>
      </div>
      {/* The postmark. */}
      <svg aria-hidden viewBox="0 0 120 80" className="absolute -bottom-9 -left-12 w-28 -rotate-12 text-foreground/70" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="84" cy="40" r="30" />
        <circle cx="84" cy="40" r="20" />
        <path d="M2 26q7-5 14 0t14 0t14 0t10 0M2 36q7-5 14 0t14 0t14 0t8 0M2 46q7-5 14 0t14 0t14 0t8 0M2 56q7-5 14 0t14 0t14 0t10 0" />
        <path d="M74 36h20M74 44h20" />
      </svg>
    </div>
  )
}
