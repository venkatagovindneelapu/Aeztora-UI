/** What is said out loud, and what the letter says. A piece with a `mark` belongs to one of the three features below. */
export type Piece = string | { text: string; mark: "filler" | "number" | "order" }

export const lines: { id: string; spoken: Piece[]; written: Piece[] }[] = [
  {
    id: "hello",
    spoken: ["okay letter to ", { text: "um", mark: "filler" }, " doctor Marchetti about ", { text: "wait which one, right,", mark: "filler" }, " Biscuit, the spaniel"],
    written: ["Dear Dr Marchetti,", " thank you for sending us Biscuit, a six year old spaniel."],
  },
  {
    id: "seen",
    spoken: ["so I saw him tuesday, limping on the left, ", { text: "no sorry, the right hind leg,", mark: "order" }, " about ", { text: "three weeks", mark: "number" }],
    written: ["I saw him on Tuesday. He has been lame on ", { text: "the right hind leg", mark: "order" }, " for ", { text: "3 weeks", mark: "number" }, "."],
  },
  {
    id: "found",
    spoken: ["x ray shows ", { text: "you know", mark: "filler" }, " a small tear in the ligament, weight is ", { text: "fourteen point two", mark: "number" }],
    written: ["The X-ray shows a partial tear of the cruciate ligament. He weighs ", { text: "14.2 kg", mark: "number" }, "."],
  },
  {
    id: "dose",
    spoken: ["put him on ", { text: "er", mark: "filler" }, " the anti inflammatory, ", { text: "one point four mil", mark: "number" }, " once a day with food, two weeks"],
    written: ["I have started an anti-inflammatory, ", { text: "1.4 ml", mark: "number" }, " once a day with food, for two weeks."],
  },
  {
    id: "rest",
    spoken: [{ text: "oh and before that,", mark: "order" }, " tell them only short walks on the lead, ", { text: "basically", mark: "filler" }, " ten minutes, no stairs"],
    written: [{ text: "Until then", mark: "order" }, " he should have short walks on the lead, ten minutes at most, and no stairs."],
  },
  {
    id: "next",
    spoken: ["and I want to see him again on the ", { text: "nineteenth", mark: "number" }, " ", { text: "ummm", mark: "filler" }, " that's it, thanks"],
    written: ["I would like to see him again on ", { text: "19 March", mark: "number" }, " and will write to you after that."],
  },
]

export const skills = [
  { id: "filler", title: "Drops the filler", text: "Every um, every false start and every note to yourself stays out of the letter." },
  { id: "number", title: "Writes numbers properly", text: "Doses, weights and dates get digits and units. Unusual ones are marked for you to check." },
  { id: "order", title: "Understands corrections", text: "Say sorry and start again. Only the last version counts, in the place where it belongs." },
] as const

/** How loud each moment of the recording was, from 0 to 1. */
export const sound = [0.2, 0.5, 0.8, 0.6, 0.3, 0.1, 0.4, 0.9, 0.7, 0.8, 0.5, 0.2, 0.1, 0.1, 0.6, 0.7, 1, 0.8, 0.5, 0.6, 0.3, 0.1, 0.5, 0.8, 0.9, 0.6, 0.4, 0.7, 0.3, 0.1, 0.2, 0.6, 0.9, 0.7, 0.8, 0.4, 0.2, 0.5, 0.7, 0.9, 0.6, 0.3, 0.1, 0.1, 0.4, 0.8, 0.7, 0.5, 0.9, 0.6, 0.2, 0.4, 0.7, 0.8, 0.5, 0.3, 0.6, 0.4, 0.2, 0.1]
