export type Trade = "Gas" | "Plumbing" | "Electrics"

export type Technician = {
  id: string
  name: string
  initials: string
  trades: Trade[]
}

export type Job = {
  id: string
  title: string
  /** Who called, and roughly where they live. */
  customer: string
  area: string
  trade: Trade
  /** Hours, so 1.5 is ninety minutes. */
  length: number
}

export type Visit = Job & {
  technician: string
  /** Hours since midnight, so 9.5 is half past nine. */
  start: number
}

export const dayStart = 8
export const dayEnd = 17
export const now = 10.25

/** Nobody arrives the minute the last job ends. */
const travel = 0.25

export const technicians: Technician[] = [
  { id: "bronagh", name: "Bronagh Kerr", initials: "BK", trades: ["Gas", "Plumbing"] },
  { id: "tomasz", name: "Tomasz Wilk", initials: "TW", trades: ["Plumbing"] },
  { id: "ife", name: "Ife Balogun", initials: "IB", trades: ["Electrics"] },
  { id: "callum", name: "Callum Reid", initials: "CR", trades: ["Gas", "Electrics"] },
]

export const planned: Visit[] = [
  { id: "v1", technician: "bronagh", start: 8, length: 1.5, title: "Boiler service", customer: "Mr Sandhu", area: "Westgate", trade: "Gas" },
  { id: "v2", technician: "bronagh", start: 9.75, length: 1.25, title: "Gas check", customer: "Quayside Lets", area: "Harbour", trade: "Gas" },
  { id: "v3", technician: "bronagh", start: 14, length: 2, title: "Radiator swap", customer: "Ms Okonjo", area: "Westgate", trade: "Plumbing" },
  { id: "v4", technician: "tomasz", start: 8.5, length: 3, title: "Bathroom first fix", customer: "The Mill, flat 6", area: "Mill Road", trade: "Plumbing" },
  { id: "v5", technician: "tomasz", start: 13.25, length: 1.5, title: "Blocked drain", customer: "Bramble Café", area: "Old Town", trade: "Plumbing" },
  { id: "v6", technician: "ife", start: 9, length: 2, title: "Consumer unit", customer: "Mrs Lindqvist", area: "Hillside", trade: "Electrics" },
  { id: "v7", technician: "ife", start: 12.5, length: 2.5, title: "Car charger", customer: "Dr Pereira", area: "Hillside", trade: "Electrics" },
  { id: "v8", technician: "callum", start: 8.25, length: 1, title: "New hob", customer: "Mr Attwell", area: "Old Town", trade: "Gas" },
  { id: "v9", technician: "callum", start: 11, length: 2.25, title: "Rewire, day 2", customer: "St Anne's Hall", area: "Harbour", trade: "Electrics" },
]

export const waiting: Job[] = [
  { id: "w1", title: "No hot water", customer: "Mrs Adeyemi", area: "Westgate", trade: "Gas", length: 1.5 },
  { id: "w2", title: "Tripping fuse", customer: "Mr Novak", area: "Old Town", trade: "Electrics", length: 1 },
  { id: "w3", title: "Leaking tap", customer: "Ms Farrell", area: "Mill Road", trade: "Plumbing", length: 0.75 },
]

export function clock(hour: number) {
  const minutes = Math.round((hour % 1) * 60)
  return `${Math.floor(hour)}:${String(minutes).padStart(2, "0")}`
}

export function duration(hours: number) {
  const whole = Math.floor(hours)
  const minutes = Math.round((hours % 1) * 60)
  return [whole && `${whole} h`, minutes && `${minutes} min`]
    .filter(Boolean)
    .join(" ")
}

/** The first moment in each gap where the job fits, for everyone who can do it. */
export function openSlots(job: Job, visits: Visit[]) {
  return technicians
    .filter((person) => person.trades.includes(job.trade))
    .flatMap((person) => {
      const day = visits
        .filter((visit) => visit.technician === person.id)
        .sort((a, b) => a.start - b.start)
      const starts = [now + travel, ...day.map((v) => v.start + v.length + travel)]
      const ends = [...day.map((v) => v.start - travel), dayEnd]
      const slots = starts
        .map((from) => Math.max(from, now + travel))
        .filter((from) => {
          const next = Math.min(...ends.filter((end) => end > from))
          const busy = day.some(
            (v) => from < v.start + v.length + travel && from + job.length > v.start - travel
          )
          return !busy && from + job.length <= next
        })
      return [...new Set(slots)].map((start) => ({ technician: person, start }))
    })
}
