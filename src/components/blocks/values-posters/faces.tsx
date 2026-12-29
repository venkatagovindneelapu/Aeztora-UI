import { FitText } from "@/components/ui/fit-text"

/** Four posters, drawn with type and flat shapes. Each has a layout of its own. */

export function SayLess() {
  return (
    <div className="flex h-full flex-col justify-between bg-brand p-[6%] text-brand-foreground">
      <FitText className="h-[8%]">SAY</FitText>
      <div className="flex h-[74%] flex-col gap-[3%]">
        <FitText className="min-h-0 flex-[5]">LE</FitText>
        <FitText className="min-h-0 flex-[5]">SS</FitText>
      </div>
    </div>
  )
}

export function NoDecks() {
  return (
    <div className="relative flex h-full flex-col gap-[3%] overflow-hidden bg-foreground p-[6%] text-background">
      <FitText className="min-h-0 flex-[2.2]">NO</FitText>
      {["one", "two", "three", "four"].map((line, index) => (
        <FitText key={line} aria-hidden={index > 0} className="min-h-0 flex-1">
          DECKS
        </FitText>
      ))}
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full stroke-brand">
        <path d="M-4 97L104 38" strokeWidth="9" />
      </svg>
    </div>
  )
}

const ugly = [
  { letter: "U", place: "top-[2%] left-[0%] h-[44%] w-[52%] -rotate-9" },
  { letter: "G", place: "top-[6%] left-[50%] h-[36%] w-[48%] rotate-14" },
  { letter: "L", place: "top-[52%] left-[6%] h-[46%] w-[36%] rotate-6" },
  { letter: "Y", place: "top-[46%] left-[44%] h-[50%] w-[54%] -rotate-12" },
]

export function ShowItUgly() {
  return (
    <div className="flex h-full flex-col gap-[6%] overflow-hidden bg-muted p-[6%] text-foreground">
      <FitText className="h-[10%]">SHOW IT</FitText>
      <span className="sr-only">ugly</span>
      <div aria-hidden className="relative min-h-0 flex-1">
        {ugly.map((item) => (
          <span key={item.letter} className={`absolute ${item.place}`}>
            <FitText className="h-full">{item.letter}</FitText>
          </span>
        ))}
      </div>
    </div>
  )
}

export function HomeBySix() {
  return (
    <div className="flex h-full flex-col justify-between bg-background p-[6%] text-foreground ring-2 ring-foreground ring-inset">
      {/* A clock at six. */}
      <svg aria-hidden viewBox="0 0 100 100" className="mx-auto h-[62%]">
        <circle cx="50" cy="50" r="50" className="fill-brand" />
        <path d="M50 6V50M50 50V82" className="fill-none stroke-brand-foreground" strokeWidth="9" />
      </svg>
      <div className="flex h-[31%] flex-col gap-[8%]">
        <FitText className="min-h-0 flex-1">HOME BY</FitText>
        <FitText className="min-h-0 flex-[1.3]">SIX</FitText>
      </div>
    </div>
  )
}
