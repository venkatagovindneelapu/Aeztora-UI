export type Piece = { id: string; title: string; from: string; minutes: number; why: string }

export const pieces: Piece[] = [
  { id: "clock", title: "The clock that ran on river water", from: "Slow Machines, issue 9", minutes: 22, why: "Kofi sent it" },
  { id: "salt", title: "Salt, again", from: "Table Notes", minutes: 4, why: "Saved on Sunday" },
  { id: "signs", title: "Who paints the ferry signs", from: "Harbour Letter", minutes: 9, why: "For the poster" },
  { id: "night", title: "A night in the last staffed lighthouse on the west coast", from: "The Long Page", minutes: 41, why: "Saved in October" },
  { id: "moss", title: "Moss is not a plant for impatient people", from: "Yard Almanac", minutes: 12, why: "Saved on Friday" },
  { id: "error", title: "The map had a street that was never there", from: "Paper Towns Review", minutes: 17, why: "Priya sent it" },
  { id: "knife", title: "Sharpen one knife well", from: "Table Notes", minutes: 6, why: "Saved on Sunday" },
  { id: "bell", title: "Recasting the bell", from: "Slow Machines, issue 9", minutes: 14, why: "Same issue as the clock" },
]

/** Picks the pieces that fill the time best. Earlier ones win when two choices are equally good. */
export function pack(list: Piece[], minutes: number) {
  let best: { sum: number; ids: string[] }[] = [{ sum: 0, ids: [] }]
  for (const piece of list) {
    const more = best.filter((set) => set.sum + piece.minutes <= minutes).map((set) => ({ sum: set.sum + piece.minutes, ids: [...set.ids, piece.id] }))
    const seen = new Set<number>()
    best = [...best, ...more].filter((set) => !seen.has(set.sum) && seen.add(set.sum))
  }
  return best.reduce((top, set) => (set.sum > top.sum ? set : top)).ids
}
