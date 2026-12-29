export const crew = ["Hamid", "Signe", "Rhys", "Priya", "Mateusz", "Ilse", "Pawel", "Bettina"] as const
export type Name = (typeof crew)[number]

export type Skill = { name: string; who: Name[]; waits: string }

/** Who can do what in the yard. `waits` is what stands still when nobody is left. */
export const skills: Skill[] = [
  { name: "Bend an oak plank", who: ["Hamid", "Signe", "Ilse"], waits: "the blue ketch gets no new side" },
  { name: "Weld", who: ["Rhys", "Pawel"], waits: "two rudders stay on the floor" },
  { name: "Mend an engine", who: ["Pawel", "Mateusz", "Rhys"], waits: "nothing leaves under its own power" },
  { name: "Sew a sail", who: ["Bettina"], waits: "eleven sails lie in the loft" },
  { name: "Drive the crane", who: ["Hamid", "Pawel", "Mateusz"], waits: "boats that are out stay out" },
  { name: "Paint a name", who: ["Ilse"], waits: "three boats go to sea without a name" },
  { name: "Splice a rope", who: ["Signe", "Bettina", "Hamid", "Rhys"], waits: "we buy rope, which hurts" },
  { name: "Write the bill", who: ["Priya", "Bettina"], waits: "nobody pays, politely" },
  { name: "Calm an owner", who: ["Priya", "Signe"], waits: "the phone rings through to the sawmill" },
  { name: "Read an old plan", who: ["Hamid", "Ilse"], waits: "the 1911 cutter stays a riddle" },
  { name: "Make soup for eight", who: ["Mateusz", "Bettina", "Priya"], waits: "it is bread again" },
]
