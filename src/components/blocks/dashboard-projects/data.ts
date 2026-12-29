/** The sample's today. Days are written as year-month-day. */
export const today = "2026-11-12"

export type Milestone = {
  id: string
  name: string
  day: string
  done: boolean
  note: string
}

export type Phase = { name: string; from: string; to: string; progress: number }

export type Track = {
  id: string
  name: string
  lead: string
  phases: Phase[]
  milestones: Milestone[]
}

export const initialTracks: Track[] = [
  {
    id: "frame",
    name: "Frame",
    lead: "Aiko Brandt",
    phases: [
      { name: "Design", from: "2026-09-01", to: "2026-10-16", progress: 100 },
      { name: "Test rides", from: "2026-10-19", to: "2026-12-04", progress: 55 },
      { name: "Final drawings", from: "2026-12-07", to: "2027-01-22", progress: 0 },
    ],
    milestones: [
      { id: "m1", name: "Geometry agreed", day: "2026-10-14", done: true, note: "Wheelbase stays at 1,520 mm." },
      { id: "m2", name: "100 kg load test", day: "2026-11-27", done: false, note: "Two frames on the rig at the university lab." },
      { id: "m3", name: "Drawings released", day: "2027-01-22", done: false, note: "The factory needs these ten days before the trial run." },
    ],
  },
  {
    id: "motor",
    name: "Motor",
    lead: "Tobias Renn",
    phases: [
      { name: "Suppliers", from: "2026-09-01", to: "2026-09-30", progress: 100 },
      { name: "Integration", from: "2026-10-05", to: "2026-12-18", progress: 40 },
      { name: "Certification", from: "2027-01-04", to: "2027-03-12", progress: 0 },
    ],
    milestones: [
      { id: "m4", name: "Motor chosen", day: "2026-09-30", done: true, note: "Rear hub, 80 Nm." },
      { id: "m5", name: "Safety lab booking", day: "2026-11-06", done: false, note: "The lab has not confirmed a slot. Without one, certification starts late." },
      { id: "m6", name: "Safety certificate", day: "2027-03-12", done: false, note: "Needed before a single bike can be sold." },
    ],
  },
  {
    id: "app",
    name: "App",
    lead: "Noemi Castel",
    phases: [
      { name: "Pairing and lock", from: "2026-09-14", to: "2026-11-20", progress: 80 },
      { name: "Ride log", from: "2026-11-23", to: "2027-02-05", progress: 0 },
      { name: "Beta", from: "2027-02-08", to: "2027-04-16", progress: 0 },
    ],
    milestones: [
      { id: "m7", name: "First unlock", day: "2026-10-09", done: true, note: "The phone opens the lock in 1.2 seconds." },
      { id: "m8", name: "200 beta riders", day: "2027-02-08", done: false, note: "Invite people from the waiting list first." },
    ],
  },
  {
    id: "factory",
    name: "Factory",
    lead: "Pawel Zajac",
    phases: [
      { name: "Line setup", from: "2026-10-19", to: "2027-01-29", progress: 20 },
      { name: "Trial run", from: "2027-02-01", to: "2027-03-19", progress: 0 },
      { name: "First 500 bikes", from: "2027-03-22", to: "2027-05-07", progress: 0 },
    ],
    milestones: [
      { id: "m9", name: "Paint line ready", day: "2026-12-11", done: false, note: "Two colours to begin with: moss and chalk." },
      { id: "m10", name: "20 trial bikes", day: "2027-03-05", done: false, note: "Ten go to the safety lab, ten to staff." },
    ],
  },
  {
    id: "launch",
    name: "Launch",
    lead: "Imani Osei",
    phases: [
      { name: "Photos and site", from: "2027-01-11", to: "2027-03-26", progress: 0 },
      { name: "Pre-orders", from: "2027-03-29", to: "2027-05-14", progress: 0 },
    ],
    milestones: [
      { id: "m11", name: "Price set", day: "2027-01-29", done: false, note: "Waits for the final cost of the battery." },
      { id: "m12", name: "Pre-orders open", day: "2027-03-29", done: false, note: "Only after the safety certificate is in hand." },
      { id: "m13", name: "First delivery", day: "2027-05-14", done: false, note: "Handed over in person at the workshop." },
    ],
  },
]

export const weeks = ["2026-11-09", "2026-11-16", "2026-11-23", "2026-11-30", "2026-12-07", "2026-12-14"]

export type Person = {
  id: string
  name: string
  initials: string
  role: string
  /** Hours available in a week. */
  hours: number
  booked: number[]
}

export const initialPeople: Person[] = [
  { id: "aiko", name: "Aiko Brandt", initials: "AB", role: "Frame", hours: 40, booked: [38, 36, 40, 32, 24, 24] },
  { id: "tobias", name: "Tobias Renn", initials: "TR", role: "Motor", hours: 40, booked: [44, 52, 48, 40, 36, 20] },
  { id: "noemi", name: "Noemi Castel", initials: "NC", role: "App", hours: 32, booked: [32, 30, 26, 28, 28, 16] },
  { id: "pawel", name: "Pawel Zajac", initials: "PZ", role: "Factory", hours: 40, booked: [22, 30, 38, 46, 40, 32] },
  { id: "imani", name: "Imani Osei", initials: "IO", role: "Launch", hours: 24, booked: [8, 8, 12, 12, 18, 20] },
  { id: "felix", name: "Felix Moreau", initials: "FM", role: "Testing", hours: 40, booked: [30, 34, 42, 36, 16, 12] },
]

export type Score = 1 | 2 | 3

export type Risk = {
  id: string
  title: string
  plan: string
  owner: string
  chance: Score
  harm: Score
  closed?: boolean
}

export const initialRisks: Risk[] = [
  { id: "r1", title: "The safety lab has no slot in January", plan: "Ask the lab in Graz for a quote by Friday", owner: "Tobias Renn", chance: 3, harm: 3 },
  { id: "r2", title: "Battery cells arrive after the trial run starts", plan: "Order 60 cells from the second supplier", owner: "Tobias Renn", chance: 2, harm: 3 },
  { id: "r3", title: "The rear rack bends above 80 kg", plan: "Thicker tube is ready for the next test", owner: "Aiko Brandt", chance: 2, harm: 2 },
  { id: "r4", title: "Paint line needs a new air permit", plan: "Permit office answers in two weeks", owner: "Pawel Zajac", chance: 1, harm: 3 },
  { id: "r5", title: "Older phones lose the lock signal", plan: "Test on five phones from 2021", owner: "Noemi Castel", chance: 2, harm: 1 },
  { id: "r6", title: "Motor supplier goes on strike", plan: "Strike was called off on 2 November", owner: "Tobias Renn", chance: 1, harm: 3, closed: true },
]
