export type Fact = {
  id: string
  /** The words around the fact. Together they make one whole sentence. */
  before: string
  value: string
  after: string
  /** Where the assistant got it from. */
  source: string
  when: string
  /** How many answers have used it. */
  used: number
  /** Worked out by the assistant, never said by the person. */
  guess?: boolean
  /** The words before it once it is no longer a guess. */
  sure?: string
}

export type Paragraph = { topic: string; facts: Fact[] }

export const letter: Paragraph[] = [
  {
    topic: "Your work",
    facts: [
      {
        id: "shop",
        before: "You run ",
        value: "a bakery with eleven seats",
        after: " by the harbour.",
        source: "You said it in your first chat",
        when: "3 March",
        used: 64,
      },
      {
        id: "saturday",
        before: "On Saturdays the rye bread is gone ",
        value: "before ten",
        after: ".",
        source: "From the sales list you shared",
        when: "9 June",
        used: 18,
      },
      {
        id: "flour",
        before: "Flour comes from Hamre mill ",
        value: "every second Tuesday",
        after: ".",
        source: "You said it while planning an order",
        when: "21 May",
        used: 27,
      },
    ],
  },
  {
    topic: "Your people",
    facts: [
      {
        id: "sister",
        before: "Your sister ",
        value: "Ingrid does the books",
        after: ", so letters about money go to her.",
        source: "You corrected me about an invoice",
        when: "14 April",
        used: 31,
      },
      {
        id: "sleep",
        before: "Nobody should ring you ",
        value: "before two in the afternoon",
        after: ", because you sleep then.",
        source: "You asked me to remember it",
        when: "2 July",
        used: 12,
      },
    ],
  },
  {
    topic: "How you like answers",
    facts: [
      {
        id: "short",
        before: "You want ",
        value: "the number first, then the reason",
        after: ".",
        source: "You asked me to remember it",
        when: "8 March",
        used: 140,
      },
      {
        id: "grams",
        before: "You weigh in ",
        value: "grams, never cups",
        after: ".",
        source: "You changed two recipes I wrote",
        when: "30 March",
        used: 52,
      },
      {
        id: "second",
        before: "And I think you are ",
        value: "planning a second shop",
        after: ".",
        source: "Three questions about rents in Leirvik",
        when: "19 November",
        used: 0,
        guess: true,
        sure: "And you are ",
      },
    ],
  },
]
