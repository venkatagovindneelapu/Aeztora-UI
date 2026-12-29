/** The letter, already broken into the lines the machine writes. At most 40 characters each. */
export const lines = [
  "To the people at Quill & Ink,",
  "",
  "I am eighty-one and I have written a",
  "letter every Sunday since 1962. My hands",
  "are slower now. Your paper is not. It",
  "takes the ink, it does not curl, and it",
  "comes on a Thursday, as you said.",
  "",
  "Last month you put in ten more sheets",
  "and a note. I have answered the note.",
  "Please find it below.",
]
export const width = 40
export const text = lines.join("\n")

export const rows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM,."]

/** Every letter sits a little differently, always in the same way. */
export const wobble = (at: number) => ({ y: ((at * 7) % 5) * 0.35 - 0.7, ink: 0.78 + ((at * 13) % 7) * 0.035 })
