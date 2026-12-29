export const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
]

/** Days are counted from the Monday of the week you post in. */
export const dayName = (day: number) => weekdays[day % 7]
export const isClosed = (day: number) => day % 7 > 4

function nextWorkday(day: number) {
  let next = day + 1
  while (isClosed(next)) next++
  return next
}

export type RepairId = "sole" | "heel" | "seam" | "clean"

export const repairs: { id: RepairId; name: string; price: number }[] = [
  { id: "sole", name: "New leather sole", price: 65 },
  { id: "heel", name: "New heels", price: 28 },
  { id: "seam", name: "Split seam, left boot", price: 18 },
  { id: "clean", name: "Clean and feed", price: 14 },
]

/** What happens on each day at the bench. One line is one day. */
export function jobsFor(picked: RepairId[]) {
  const jobs: string[] = []
  if (picked.includes("sole"))
    jobs.push("Old sole off, new cork laid", "New sole stitched and trimmed")
  if (picked.includes("heel")) jobs.push("Heels built up and nailed")
  if (picked.includes("seam")) jobs.push("Seam stitched by hand")
  if (picked.includes("clean")) {
    // Cleaning fits in after the last job, so it only takes a day when it is the only one.
    const last = jobs.pop()
    jobs.push(last ? `${last}, then a good clean` : "Cleaned, fed and brushed")
  }
  return jobs.length ? jobs : ["Packed up again, nothing to pay"]
}

export function scheduleFor(post: number, picked: RepairId[]) {
  const price = nextWorkday(post)
  const jobs: { day: number; text: string }[] = []
  let day = price
  for (const text of jobsFor(picked)) {
    day = nextWorkday(day)
    jobs.push({ day, text })
  }
  return { post, price, bench: jobs[0].day, back: nextWorkday(day), jobs }
}

export type Schedule = ReturnType<typeof scheduleFor>

const words = ["three", "four", "five", "six", "seven", "eight", "nine", "ten"]
export const inWords = (count: number) => words[count - 3] ?? `${count}`
