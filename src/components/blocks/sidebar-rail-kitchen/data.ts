export type Line = { count: number; dish: string; note?: string; station: "Fire" | "Cold" | "Sweet" }
export type Ticket = { id: number; table: string; people: number; minutes: number; lines: Line[]; allergy?: string }

export const firstTickets: Ticket[] = [
  { id: 418, table: "Table 7", people: 4, minutes: 19, allergy: "Nuts, seat 2", lines: [{ count: 2, dish: "Hake, brown butter", station: "Fire" }, { count: 1, dish: "Lamb shoulder", note: "Well done", station: "Fire" }, { count: 1, dish: "Beetroot and barley", station: "Cold" }] },
  { id: 419, table: "Table 2", people: 2, minutes: 14, lines: [{ count: 2, dish: "Lamb shoulder", station: "Fire" }, { count: 1, dish: "Bread and smoked butter", station: "Cold" }] },
  { id: 420, table: "Bar 3", people: 1, minutes: 11, lines: [{ count: 1, dish: "Mussels, cider", note: "No parsley", station: "Fire" }] },
  { id: 421, table: "Table 11", people: 6, minutes: 8, lines: [{ count: 3, dish: "Hake, brown butter", station: "Fire" }, { count: 2, dish: "Beetroot and barley", station: "Cold" }, { count: 1, dish: "Leek pie", station: "Fire" }, { count: 2, dish: "Bread and smoked butter", station: "Cold" }] },
  { id: 422, table: "Table 4", people: 3, minutes: 6, allergy: "Shellfish, whole table", lines: [{ count: 2, dish: "Leek pie", station: "Fire" }, { count: 1, dish: "Lamb shoulder", station: "Fire" }] },
  { id: 423, table: "Table 9", people: 2, minutes: 4, lines: [{ count: 1, dish: "Burnt cream", station: "Sweet" }, { count: 1, dish: "Pear, rye crumbs", note: "Two spoons", station: "Sweet" }] },
  { id: 424, table: "Bar 1", people: 1, minutes: 2, lines: [{ count: 1, dish: "Bread and smoked butter", station: "Cold" }, { count: 1, dish: "Mussels, cider", station: "Fire" }] },
  { id: 425, table: "Table 5", people: 4, minutes: 1, lines: [{ count: 2, dish: "Hake, brown butter", station: "Fire" }, { count: 2, dish: "Leek pie", note: "One without cream", station: "Fire" }] },
]

export const dishes = ["Hake, brown butter", "Lamb shoulder", "Mussels, cider", "Leek pie", "Beetroot and barley", "Bread and smoked butter", "Burnt cream", "Pear, rye crumbs"]
export const firstLeft: Record<string, number> = { "Hake, brown butter": 11, "Lamb shoulder": 6, "Mussels, cider": 4, "Leek pie": 9, "Beetroot and barley": 14, "Bread and smoked butter": 30, "Burnt cream": 8, "Pear, rye crumbs": 7 }

export const prep = [
  { id: "p1", what: "Pick two trays of parsley", who: "Wen", by: "17:00" },
  { id: "p2", what: "Portion the hake, 140 g", who: "Rosa", by: "17:15" },
  { id: "p3", what: "Burn the cream, not the towel", who: "Ivo", by: "17:30" },
  { id: "p4", what: "Rye crumbs, one more batch", who: "Ivo", by: "18:00" },
  { id: "p5", what: "Stock on for tomorrow", who: "Wen", by: "21:00" },
]

export const bookings = [
  { at: "18:00", name: "Hollis", people: 2, note: "By the window" },
  { at: "18:30", name: "Dahl", people: 6, note: "Birthday, cake at nine" },
  { at: "19:00", name: "Osei", people: 4, note: "One nut allergy" },
  { at: "19:15", name: "Marten", people: 2, note: "" },
  { at: "20:00", name: "Quill", people: 5, note: "High chair" },
  { at: "20:45", name: "Farrow", people: 2, note: "Comes from the theatre" },
]
