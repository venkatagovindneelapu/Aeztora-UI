/** The stations a message passes on its way. `at` is their place on the line, from 0 to 1. */
export const stations = [
  { name: "You", at: 0.05 },
  { name: "Front door", at: 0.25 },
  { name: "Post room", at: 0.46 },
  { name: "Workshop", at: 0.94 },
]
/** Where the line is cut. */
export const CUT = 0.66

export const errorNumber = "KB-500-7Q2M"

export const message = `Hello, my dinghy Pipit has a soft patch in the floor, about the size of a plate, left of the centreboard. She is a 1974 Heron, 3.4 m long, on a trailer.

Could you look at her before Easter? I can bring her on any Friday.

Ines Moreau, ines@pipit.example`

/** Seconds to wait before each new try. The last one repeats. */
export const waits = [12, 24, 48]

/**
 * Sends the message again. Put your own request here and return true when it worked.
 * This sample sends nothing: it fails until the third try.
 */
export async function sendAgain(tries: number) {
  await new Promise((done) => setTimeout(done, 1300))
  return tries >= 3
}

/** The time of day, counted in seconds after 14:32:08, when it first went wrong. */
export function clock(seconds: number) {
  const all = 14 * 3600 + 32 * 60 + 8 + seconds
  return [Math.floor(all / 3600), Math.floor(all / 60) % 60, all % 60].map((part) => String(part).padStart(2, "0")).join(":")
}
