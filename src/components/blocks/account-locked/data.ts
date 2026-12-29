export const brand = "Oakfield Pensions"

export type Try = {
  id: string
  time: string
  place: string
  device: string
  /** What was typed, in words that help and do not give anything away. */
  typed: string
  /** Kilometres from where the person usually signs in. */
  away: number
}

/** Sample data: the five tries that locked the account, the newest first. */
export const tries: Try[] = [
  { id: "a", time: "22:46", place: "Ghent, Belgium", device: "Phone you use every day", typed: "Close, but not right", away: 0 },
  { id: "b", time: "22:45", place: "Ghent, Belgium", device: "Phone you use every day", typed: "A password you had until May", away: 0 },
  { id: "c", time: "22:41", place: "Gdansk, Poland", device: "Linux computer, never seen", typed: "Nothing like yours", away: 1140 },
  { id: "d", time: "22:41", place: "Gdansk, Poland", device: "Linux computer, never seen", typed: "Nothing like yours", away: 1140 },
  { id: "e", time: "19:08", place: "Bruges, Belgium", device: "Work laptop", typed: "Caps lock was on", away: 40 },
]

export const farthest = 1140

export type Answer = "me" | "other"

/** What happens when somebody else was at the door, one step after the other. */
export const steps = ["Sign out the 3 devices that are in", "Stop the old password", "Send a letter with a new code to your home"]
