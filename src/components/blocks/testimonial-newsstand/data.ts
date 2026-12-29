import { samplePhoto } from "@/lib/sample-photos"

export type Paper = {
  name: string
  /** How the name is set, as classes. */
  masthead: string
  line: string
  headline: string
  quote: string
  author: string
  href: string
  /** A magazine has a photo over its whole cover. */
  cover?: string
  photo?: string
  alt?: string
}

// Invented papers and sample photos. Put your own in their place.
export const papers: Paper[] = [
  {
    name: "The Holm Courier",
    masthead: "font-serif text-[1.3rem] sm:text-[1.45rem] leading-none font-bold tracking-tight",
    line: "Saturday 14 November 2026",
    headline: "The end of the ceiling light",
    quote: "I put it on the desk to test it. That was in March. I have stopped pretending I will send it back.",
    author: "Ada Winther",
    href: "#holm-courier",
    photo: samplePhoto("lamp-evening"),
    alt: "A desk lamp with a copper shade lighting a grey wall",
  },
  {
    name: "Kiln",
    masthead: "font-heading text-[4.6rem] leading-[0.8] font-semibold tracking-[-0.07em]",
    line: "Issue 31, winter",
    headline: "Objects that shut up",
    quote: "A lamp with no app, no voice and no opinion about you.",
    author: "Joost Vermeer-Lind",
    href: "#kiln",
    cover: samplePhoto("lamp-head"),
    alt: "A cream reading lamp on a wooden shelf",
  },
  {
    name: "Evening Ledger",
    masthead: "font-serif text-[1.7rem] leading-none font-medium italic",
    line: "3 December 2026, page 22",
    headline: "What we kept this year",
    quote: "Of the thirty-four things we were sent, two stayed in the office. The other one is a stapler.",
    author: "The home desk",
    href: "#evening-ledger",
    photo: samplePhoto("lamp-desk"),
    alt: "A white desk with a black lamp, a laptop and a mug",
  },
  {
    name: "NORD/OST",
    masthead: "text-[2.3rem] leading-[0.85] font-semibold tracking-[-0.05em]",
    line: "No. 118, the quiet issue",
    headline: "Copper, cotton, one screw",
    quote: "You can take it apart with a coin. We did, twice, and it was better the second time.",
    author: "Signe Aaby",
    href: "#nord-ost",
    cover: samplePhoto("lamp-bedside"),
    alt: "A copper lamp beside a white bed",
  },
  {
    name: "the bench report",
    masthead: "font-mono text-xl leading-none font-medium tracking-tight",
    line: "Test 402, reading lamps under $200",
    headline: "Best of nine, and not close",
    quote: "It lost four points for the short cable. It won everything else.",
    author: "Test room, 61 hours",
    href: "#bench-report",
  },
]

export const scores = [
  { name: "Dusk", score: 91 },
  { name: "Lamp B", score: 74 },
  { name: "Lamp C", score: 71 },
  { name: "Lamp D", score: 58 },
]
