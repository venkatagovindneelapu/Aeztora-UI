export type Loan = { id: number; tool: string; who: string; back: string }
export type Draft = Omit<Loan, "id">

export const empty: Draft = { tool: "", who: "", back: "" }
/* What people see before they typed anything. It shows the shape of a good row. */
export const ghosts: Draft[] = [
  { tool: "Long ladder", who: "Maud from number 12", back: "Friday" },
  { tool: "Tile cutter", who: "The Osmans", back: "May 4" },
  { tool: "Hedge trimmer", who: "Reto", back: "Sunday" },
  { tool: "Wallpaper table", who: "Ida, top floor", back: "In two weeks" },
  { tool: "Pressure washer", who: "Garden group", back: "Monday" },
]
export const samples: Draft[] = [
  { tool: "Long ladder", who: "Maud Ferris", back: "Friday" },
  { tool: "Tile cutter", who: "Yusuf Osman", back: "May 4" },
  { tool: "Hedge trimmer", who: "Reto Frei", back: "Sunday" },
  { tool: "Wallpaper table", who: "Ida Lund", back: "May 12" },
]
export const pasteHint = "Drill, Kavya, Saturday\nPaint sprayer, Otis, May 9\nSack truck, Clara, tonight"

/** Turns pasted text into rows: one per line, parts split by a tab, a comma or a semicolon. */
export function readRows(text: string): Draft[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.split(/\t|,|;/).map((part) => part.trim()))
    .filter((parts) => parts[0])
    .map(([tool, who = "", back = ""]) => ({ tool, who, back }))
}
