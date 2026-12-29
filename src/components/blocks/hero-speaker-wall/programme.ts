export type Day = "thu" | "fri"

export type Speaker = { name: string; talk: string; text: string; day: Day; at: string; room: string; job: string }

export const speakers: Speaker[] = [
  { name: "Moira Lindqvist", talk: "The bridge that is never finished", text: "Paint starts at one end again on the day it reaches the other. What that does to a team.", day: "thu", at: "09:30", room: "Turbine hall", job: "Looks after a railway bridge" },
  { name: "Ruben Asselin", talk: "Four thousand lifts", text: "How to know which one will stop next, with a notebook and no sensors.", day: "thu", at: "10:15", room: "Turbine hall", job: "Lift mechanic" },
  { name: "Aiko Tamura", talk: "Old code, kept warm", text: "A payroll system from 1987 that still pays 60,000 people on Fridays.", day: "thu", at: "11:30", room: "Boiler room", job: "Software engineer" },
  { name: "Rafael Couto", talk: "A museum of spare parts", text: "Why we keep one of everything, and who gets to throw things out.", day: "thu", at: "13:45", room: "Boiler room", job: "Stores manager" },
  { name: "Imogen Vale", talk: "The night shift writes it down", text: "Handing over a hospital in nine minutes, twice a day.", day: "thu", at: "15:00", room: "Turbine hall", job: "Ward sister" },
  { name: "Leandro Baptista", talk: "Rust is a clock", text: "Reading the age of a leak from its colour.", day: "thu", at: "16:15", room: "Turbine hall", job: "Pipeline inspector" },
  { name: "Solveig Aune", talk: "Snow, again", text: "Eighty kilometres of road, every morning, before the school bus.", day: "fri", at: "09:30", room: "Turbine hall", job: "Plough driver" },
  { name: "Hamid Sadeghi", talk: "Servers in a former dairy", text: "Running a small cloud with a leaking roof and good neighbours.", day: "fri", at: "10:15", room: "Boiler room", job: "Site engineer" },
  { name: "Rosa Adeyemi", talk: "The manual nobody reads", text: "We rewrote 900 pages as 40 stickers. Calls fell by half.", day: "fri", at: "11:30", room: "Boiler room", job: "Technical writer" },
  { name: "Tomas Reyl", talk: "Tuning an organ in July", text: "Heat moves everything. So you wait.", day: "fri", at: "13:45", room: "Turbine hall", job: "Organ builder" },
  { name: "Carys Bowen", talk: "Who fixes the fixers", text: "Rest, tools and pay in a repair crew of eleven.", day: "fri", at: "15:00", room: "Turbine hall", job: "Runs a repair yard" },
]

export const days = [
  { id: "all", name: "Both days" },
  { id: "thu", name: "Thursday 17" },
  { id: "fri", name: "Friday 18" },
] as const

export const PRICES = { one: 190, two: 320 }
