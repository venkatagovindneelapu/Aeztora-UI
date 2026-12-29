export const DAYS = 365
export const PRICE = 38
export const YEAR = 2027

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
const lengths = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
const weekdays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

/** 1 January 2027 is a Friday, so the first column starts with four empty places. */
export const LEAD = 4
export const WEEKS = Math.ceil((DAYS + LEAD) / 7)

export const starts = lengths.map((_, month) => lengths.slice(0, month).reduce((sum, days) => sum + days, 0))
export const monthMarks = months.map((name, month) => ({ name, short: name.slice(0, 3), week: Math.floor((starts[month] + LEAD) / 7) }))

export function dateOf(day: number) {
  const month = starts.findLastIndex((start) => start <= day)
  return `${weekdays[(day + LEAD) % 7]} ${day - starts[month] + 1} ${months[month]}`
}

export type Gift = { from: string; note: string }

const givers: Gift[] = [
  { from: "Omar", note: "for the woman who stayed on the line until six" },
  { from: "Class 4b, Ribe", note: "from the bake sale" },
  { from: "Ingrid", note: "my brother's birthday" },
  { from: "A night nurse", note: "I know what three in the morning is like" },
  { from: "Pavel and Lien", note: "we met on a night like this one" },
  { from: "The Tuesday choir", note: "sing to them if they like" },
  { from: "Nuala", note: "somebody did this for me" },
  { from: "Bakery Holm", note: "we are up anyway" },
  { from: "No name", note: "just keep it lit" },
]

/** A number from 0 to 1 that looks random but is the same for a day every time. */
function scatter(day: number) {
  let mixed = Math.imul(day + 1, 1540483477)
  mixed = Math.imul(mixed ^ (mixed >>> 15), 668265261)
  return ((mixed ^ (mixed >>> 13)) >>> 0) / 4294967296
}

/** The same nights are lit on every visit: about two in three, more in winter. */
export const given: Record<number, Gift> = Object.fromEntries(
  Array.from({ length: DAYS }, (_, day) => day)
    .filter((day) => {
      const winter = Math.abs(day - 182) / 182
      return scatter(day) < 0.42 + winter * 0.42
    })
    .map((day) => [day, givers[(day * 31) % givers.length]])
)
