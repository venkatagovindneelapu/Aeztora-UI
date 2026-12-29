/** An evening class of 24 people. Put your own learners and tests in their place. */
export type SkillId = "listening" | "reading" | "writing" | "speaking"
export const skills: { id: SkillId; name: string }[] = [
  { id: "listening", name: "Listening" },
  { id: "reading", name: "Reading" },
  { id: "writing", name: "Writing" },
  { id: "speaking", name: "Speaking" },
]
export const tests = ["Sep 8", "Sep 22", "Oct 6", "Oct 20", "Nov 3", "Nov 17", "Dec 1", "Dec 15"]
/** Below this a learner does not pass. */
export const PASS = 55

export type Learner = { id: string; name: string; from: string; came: number; scores: Record<SkillId, number[]> }

/** First score, last score and evenings missed. */
const people: [string, string, number, number, number][] = [
  ["Amira Saleh", "Aleppo", 48, 81, 1], ["Anton Petkov", "Plovdiv", 62, 66, 3], ["Camila Duarte", "Recife", 57, 74, 0], ["Chidi Eze", "Enugu", 66, 88, 1],
  ["Dov Peretz", "Haifa", 59, 47, 6], ["Esra Kaya", "Izmir", 52, 69, 2], ["Farid Noori", "Herat", 34, 58, 1], ["Hiro Matsuda", "Sendai", 71, 78, 0],
  ["Ife Adeleke", "Ibadan", 60, 72, 2], ["Imre Szabo", "Pecs", 55, 51, 4], ["Joaquin Vera", "Cusco", 45, 63, 2], ["Kavya Menon", "Kochi", 74, 91, 0],
  ["Leandro Rossi", "Bari", 68, 64, 3], ["Lien Tran", "Hue", 41, 70, 0], ["Mirela Popa", "Iasi", 63, 77, 1], ["Nadia Belkacem", "Oran", 50, 53, 5],
  ["Odalys Cruz", "Santa Clara", 58, 79, 1], ["Omar Farah", "Hargeisa", 38, 49, 3], ["Pawel Zurek", "Lublin", 65, 73, 1], ["Rafael Lima", "Natal", 70, 68, 2],
  ["Soraya Karimi", "Shiraz", 54, 83, 0], ["Tunde Bello", "Lagos", 61, 76, 1], ["Wen Zhao", "Kunming", 47, 60, 2], ["Zofia Wilk", "Torun", 72, 85, 0],
]

export const learners: Learner[] = people.map(([name, from, first, last, away], p) => ({
  id: name.toLowerCase().replace(" ", "-"),
  name,
  from,
  came: 28 - away,
  scores: Object.fromEntries(
    skills.map((skill, s) => {
      const lean = ((p * 7 + s * 11) % 19) - 9
      return [
        skill.id,
        tests.map((_, t) => {
          const way = first + ((last - first) * t) / (tests.length - 1)
          const wobble = t === tests.length - 1 ? 0 : Math.sin(p * 2.3 + s * 1.9 + t * 1.7) * 6
          return Math.round(Math.max(18, Math.min(98, way + lean + wobble)))
        }),
      ]
    })
  ) as Record<SkillId, number[]>,
}))

export const last = (values: number[]) => values[values.length - 1]
export const gained = (values: number[]) => last(values) - values[0]
/** The class as a line: the mean of every test. */
export const classLine = (skill: SkillId) => tests.map((_, t) => learners.reduce((sum, item) => sum + item.scores[skill][t], 0) / learners.length)

export const orders = {
  help: { name: "Needs help", sort: (skill: SkillId) => (a: Learner, b: Learner) => last(a.scores[skill]) - last(b.scores[skill]) },
  growth: { name: "Most progress", sort: (skill: SkillId) => (a: Learner, b: Learner) => gained(b.scores[skill]) - gained(a.scores[skill]) },
  name: { name: "Name", sort: () => (a: Learner, b: Learner) => a.name.localeCompare(b.name) },
}
export type OrderId = keyof typeof orders
