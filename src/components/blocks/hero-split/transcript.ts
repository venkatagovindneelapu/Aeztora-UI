export type Turn = {
  id: string
  speaker: "interviewer" | "guest"
  text: string
}

export const recording = {
  title: "Lighthouse keepers, tape 7",
  meta: "Recorded on Utsira, 3 March",
  /** Where this part of the tape begins, in seconds. */
  offset: 754,
}

export const people = {
  interviewer: { name: "You", initials: "Y" },
  guest: { name: "Ragnhild Aase", initials: "RA" },
}

const turns: Turn[] = [
  {
    id: "t1",
    speaker: "interviewer",
    text: "What did you do when the light went out?",
  },
  {
    id: "t2",
    speaker: "guest",
    text: "You wound it by hand. Every four hours, all night. My father did two turns and I did one, from when I was eleven.",
  },
  {
    id: "t3",
    speaker: "interviewer",
    text: "And if you slept through it?",
  },
  {
    id: "t4",
    speaker: "guest",
    text: "Then a boat would not come home. So nobody slept through it.",
  },
]

export type Word = { text: string; start: number; end: number }

/** Gives each word a time: long words take longer, and people breathe at the end of a sentence. */
function timed() {
  let clock = 0.4
  const lines = turns.map((turn) => {
    const words: Word[] = turn.text.split(" ").map((text) => {
      const start = clock
      const end = start + 0.14 + text.length * 0.045
      clock = end + (/[.?]$/.test(text) ? 0.55 : /,$/.test(text) ? 0.22 : 0.03)
      return { text, start, end }
    })
    clock += 0.35
    return { ...turn, words, start: words[0].start, end: words[words.length - 1].end }
  })
  return { lines, length: clock }
}

export const { lines, length } = timed()
export type Line = (typeof lines)[number]

const BARS = 88

/** One bar per slice of tape, in percent: loud inside a word, quiet between them. Whole numbers, so server and browser agree. */
export const bars = Array.from({ length: BARS }, (_, i) => {
  const time = ((i + 0.5) / BARS) * length
  const line = lines.find((item) => time >= item.start && time <= item.end)
  const word = line?.words.find((item) => time >= item.start && time <= item.end)
  if (!word) return 8
  const swing = Math.abs(Math.sin(i * 2.4) * 0.6 + Math.sin(i * 0.9) * 0.4)
  return Math.round((line?.speaker === "guest" ? 40 : 22) + swing * 55)
})

export function stamp(seconds: number) {
  const total = Math.floor(seconds + recording.offset)
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`
}
