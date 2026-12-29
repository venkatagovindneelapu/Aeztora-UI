const monthDays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

/** Days of 2025 on which the boat went out, as month, day and number of launches. */
const launches: Record<number, string> = {
  1: "3 11 12:2 26",
  2: "2 14:3 15 27",
  3: "8 9 23 30",
  4: "5 12 18:2 19 20 21:2",
  5: "3 4 10 17 18:2 24 25 31",
  6: "1 7:2 8 14 15 21:2 22 28 29:2",
  7: "4 5:2 6 11 12:3 13 18 19:2 20 25 26:2 27 30",
  8: "1 2:3 3 8 9:2 10 14:5 15 16:2 17 22 23:2 24 25 30",
  9: "5 6 13:2 14 20 27",
  10: "4 11 12 24:2 25",
  11: "7 8:2 22 23",
  12: "6 7 20 28:2",
}

/** Launches on each day of the year, 365 numbers. */
export const days: number[] = monthDays.flatMap((length, month) => {
  const row = Array.from({ length }, () => 0)
  launches[month + 1].split(" ").forEach((item) => {
    const [day, times = "1"] = item.split(":")
    row[Number(day) - 1] = Number(times)
  })
  return row
})

/** How many people came home, about, for every launch. Counted by the crew. */
const people = [0, 2, 4, 7, 11, 23]

export const totals = days.reduce<{ launches: number; people: number }[]>((all, count) => {
  const last = all[all.length - 1] ?? { launches: 0, people: 0 }
  return [...all, { launches: last.launches + count, people: last.people + people[count] }]
}, [])

/** The four quarters. On a phone each of them is a line of its own. */
export const quarters = [0, 3, 6, 9].map((first) => {
  const from = monthDays.slice(0, first).reduce((sum, day) => sum + day, 0)
  const months = [0, 1, 2].map((at) => ({ name: monthNames[first + at].slice(0, 3), length: monthDays[first + at] }))
  return { from, length: months.reduce((sum, month) => sum + month.length, 0), months }
})

export function dateOf(day: number) {
  let left = day
  let month = 0
  while (left >= monthDays[month]) left -= monthDays[month++]
  return `${left + 1} ${monthNames[month]}`
}

export type Entry = { day: number; title: string; text: string }

/** Lines from the log book, each on its own day. */
export const entries: Entry[] = [
  { day: 2, title: "First launch of the year", text: "A dinghy without oars off the north beach. Two brothers, very cold and very sorry." },
  { day: 44, title: "Three times in one night", text: "Force nine from the west. The third launch was for the crew of the boat that had helped the first." },
  { day: 110, title: "Easter Monday", text: "Cut off by the tide on the causeway, as every Easter. Seven people, one pram." },
  { day: 192, title: "The hottest Saturday", text: "Three paddle boards, blown out one after the other. Nobody had looked at the flag." },
  { day: 225, title: "Five launches", text: "The regatta met a squall at ten past three. Twenty-three people came back in our boat, all of them talking." },
  { day: 296, title: "A cow", text: "It counts as a launch. It does not count as a person." },
  { day: 361, title: "The last one", text: "A fishing boat with a rope in its screw, towed home for dinner. The skipper sent fish." },
]
