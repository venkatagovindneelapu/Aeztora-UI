export type Job = { id: string; name: string; client: string; rate: number; fill: string; text: string }

export const jobs: Job[] = [
  { id: "novel", name: "Novel, chapter 14", client: "Lantern Street Books", rate: 38, fill: "bg-chart-1", text: "text-background" },
  { id: "manual", name: "Dishwasher manual", client: "Vessel Home", rate: 52, fill: "bg-chart-2", text: "text-background" },
  { id: "film", name: "Film subtitles", client: "Nordlicht Film", rate: 46, fill: "bg-chart-3", text: "text-background" },
  { id: "office", name: "Letters and bills", client: "Nobody pays for this", rate: 0, fill: "bg-foreground/70", text: "text-background" },
  { id: "break", name: "Break", client: "Nobody should", rate: 0, fill: "bg-foreground/15", text: "text-foreground" },
]
export const jobOf = (id: string) => jobs.find((job) => job.id === id) ?? jobs[0]

/** Minutes since midnight. A piece without an end is still running. */
export type Piece = { id: string; job: string; from: number; to: number | null }

export const opens = 8 * 60
export const closes = 18 * 60
/** The clock of the sample starts at 14:36:17. */
export const firstSecond = (14 * 60 + 36) * 60 + 17

export const firstPieces: Piece[] = [
  { id: "a", job: "novel", from: 500, to: 585 },
  { id: "b", job: "manual", from: 610, to: 695 },
  { id: "c", job: "office", from: 695, to: 717 },
  { id: "d", job: "film", from: 780, to: 820 },
  { id: "e", job: "novel", from: 834, to: null },
]

export type Stretch = { id: string; job: string | null; from: number; to: number; running: boolean }

/** The pieces in order, with the holes between them. */
export function stretches(pieces: Piece[], now: number): Stretch[] {
  const list: Stretch[] = []
  let last: number | null = null
  for (const piece of [...pieces].sort((a, b) => a.from - b.from)) {
    if (last !== null && piece.from > last) list.push({ id: `hole-${last}`, job: null, from: last, to: piece.from, running: false })
    const to = piece.to ?? now
    list.push({ id: piece.id, job: piece.job, from: piece.from, to, running: piece.to === null })
    last = to
  }
  if (last !== null && now > last) list.push({ id: `hole-${last}`, job: null, from: last, to: now, running: false })
  return list
}

export const clock = (minutes: number) => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`
export function long(minutes: number) {
  const hours = Math.floor(minutes / 60)
  if (!hours) return `${minutes} min`
  return minutes % 60 ? `${hours} h ${minutes % 60} min` : `${hours} h`
}
export function running(seconds: number) {
  const two = (n: number) => String(n).padStart(2, "0")
  return `${Math.floor(seconds / 3600)}:${two(Math.floor(seconds / 60) % 60)}:${two(seconds % 60)}`
}
