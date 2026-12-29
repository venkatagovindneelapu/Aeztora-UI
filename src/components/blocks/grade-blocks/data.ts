export type Test = { id: string; name: string; weight: number; mark: number; day: string; open?: boolean }

/** Sample marks. The weights add up to 100. */
export const tests: Test[] = [
  { id: "motion", name: "Motion", weight: 10, mark: 68, day: "18 September" },
  { id: "pendulum", name: "Pendulum lab", weight: 8, mark: 84, day: "9 October" },
  { id: "forces", name: "Forces", weight: 12, mark: 59, day: "6 November" },
  { id: "springs", name: "Springs lab", weight: 8, mark: 91, day: "27 November" },
  { id: "midterm", name: "Midterm", weight: 20, mark: 72, day: "15 January" },
  { id: "waves", name: "Waves", weight: 12, mark: 70, day: "12 March", open: true },
  { id: "lens", name: "Lens lab", weight: 8, mark: 80, day: "9 April", open: true },
  { id: "final", name: "Final exam", weight: 22, mark: 65, day: "4 June", open: true },
]

export const goals = [
  { grade: "A", from: 80 },
  { grade: "B", from: 70 },
  { grade: "C", from: 60 },
]
