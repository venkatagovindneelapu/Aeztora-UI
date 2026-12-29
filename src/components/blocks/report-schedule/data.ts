export const days = [
  { short: "Mon", long: "Monday", date: "21 Dec" },
  { short: "Tue", long: "Tuesday", date: "22 Dec" },
  { short: "Wed", long: "Wednesday", date: "23 Dec" },
  { short: "Thu", long: "Thursday", date: "17 Dec" },
  { short: "Fri", long: "Friday", date: "18 Dec" },
  { short: "Sat", long: "Saturday", date: "19 Dec" },
  { short: "Sun", long: "Sunday", date: "20 Dec" },
]

/** Today is Thursday and it is 14:20. */
export const today = { day: 3, time: "14:20" }

export interface Report {
  id: string
  name: string
  kind: "PDF" | "Sheet"
  time: string
  /** 0 is Monday. */
  days: number[]
  people: string[]
  /** People who are not shown with a face. */
  more: number
  isOn: boolean
  lastSent: string
}

export const reports: Report[] = [
  { id: "morning", name: "Morning brief for the masters", kind: "PDF", time: "06:30", days: [0, 1, 2, 3, 4, 5, 6], people: ["Ravi Lindqvist", "Solveig Aas", "Imogen Tait"], more: 5, isOn: true, lastSent: "Today, 06:30" },
  { id: "units", name: "Units per month and cargo", kind: "Sheet", time: "07:00", days: [0], people: ["Hanne Vestergaard", "Rafael Ortiz"], more: 0, isOn: true, lastSent: "Mon 14 Dec, 07:00" },
  { id: "late", name: "Late sailings and why", kind: "PDF", time: "17:00", days: [0, 1, 2, 3, 4], people: ["Ama Boateng", "Tomas Lindahl"], more: 1, isOn: true, lastSent: "Wed 16 Dec, 17:00" },
  { id: "cold", name: "Cold chain readings", kind: "Sheet", time: "20:15", days: [1, 4], people: ["Marit Sundby"], more: 3, isOn: true, lastSent: "Tue 15 Dec, 20:15" },
  { id: "money", name: "Costs that were not quoted", kind: "Sheet", time: "09:00", days: [4], people: ["Rafael Ortiz"], more: 0, isOn: false, lastSent: "Fri 4 Dec, 09:00" },
]

/** The next day and time a report leaves, counted from today. */
export function nextSend({ days: on, time, isOn }: Report) {
  if (!isOn || on.length === 0) return null
  for (let ahead = 0; ahead <= 7; ahead++) {
    const day = (today.day + ahead) % 7
    if (!on.includes(day) || (ahead === 0 && time <= today.time)) continue
    return { ahead, words: ahead === 0 ? `Today, ${time}` : ahead === 1 ? `Tomorrow, ${time}` : `${days[day].long}, ${time}` }
  }
  return null
}
