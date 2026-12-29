export const markers = [
  { id: "customers", name: "Customers", who: "2,140 customers, by post in May" },
  { id: "staff", name: "Our staff", who: "86 people who work here, without names" },
  { id: "us", name: "The two owners", who: "Marit and Joris, at the kitchen table" },
] as const

export type MarkerId = (typeof markers)[number]["id"]
export type Grade = "A" | "B" | "C" | "D"

export type Subject = {
  name: string
  about: string
  /** This year and last year. */
  marks: Record<MarkerId, [Grade, Grade]>
  remark: Record<MarkerId, string>
}

export const subjects: Subject[] = [
  {
    name: "Punctuality",
    about: "The van comes when we said it would",
    marks: { customers: ["B", "C"], staff: ["B", "B"], us: ["A", "B"] },
    remark: {
      customers: "On time nine days in ten. On the tenth nobody rings.",
      staff: "Better since the north round has two vans.",
      us: "94 of 100 visits inside the hour. We are proud of this one.",
    },
  },
  {
    name: "Sums",
    about: "The bill is right the first time",
    marks: { customers: ["A", "B"], staff: ["A", "A"], us: ["A", "B"] },
    remark: {
      customers: "Not one mistake this year. Thank you.",
      staff: "Femke checks every bill twice. Give her a prize.",
      us: "Six wrong bills out of 11,300.",
    },
  },
  {
    name: "Spoken language",
    about: "A person picks up, and says it plainly",
    marks: { customers: ["B", "D"], staff: ["C", "D"], us: ["B", "C"] },
    remark: {
      customers: "You picked up in the end. Last year you did not.",
      staff: "Mondays need a third person on the phone.",
      us: "Two minutes on average, eleven on a Monday.",
    },
  },
  {
    name: "Behaviour when wrong",
    about: "We say sorry and put it right",
    marks: { customers: ["A", "B"], staff: ["B", "C"], us: ["B", "B"] },
    remark: {
      customers: "They came back on a Sunday for a tap.",
      staff: "Saying sorry is easier when you may also pay for it.",
      us: "We paid 41 repairs of our own work.",
    },
  },
  {
    name: "Handwriting",
    about: "You can read what we did",
    marks: { customers: ["D", "D"], staff: ["C", "C"], us: ["C", "D"] },
    remark: {
      customers: "My pharmacist could not read it either.",
      staff: "The tablets help, when they are charged.",
      us: "Typed notes from September. We promise.",
    },
  },
]

export const points: Record<Grade, number> = { A: 4, B: 3, C: 2, D: 1 }

/** The usual mark over all subjects, as a letter. */
export function overall(marker: MarkerId, year: 0 | 1): Grade {
  const mean = subjects.reduce((sum, item) => sum + points[item.marks[marker][year]], 0) / subjects.length
  return (Object.keys(points) as Grade[]).reduce((best, letter) => (Math.abs(points[letter] - mean) < Math.abs(points[best] - mean) ? letter : best))
}
