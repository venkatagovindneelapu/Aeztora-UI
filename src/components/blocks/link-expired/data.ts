/** Sample data. Your server knows when a link was sent and when it was opened. Times are minutes after midnight. */
export const brand = "Papermoon"
export const address = "m•••••@studiokessel.eu"

export const first = { sent: 9 * 60 + 12, ends: 9 * 60 + 27, opened: 10 * 60 + 41 }
/** The new link, if somebody asks for one. It lives as long as the first. */
export const next = { sent: 10 * 60 + 42, ends: 10 * 60 + 57 }

/** The part of the day that the line shows. */
export const day = { from: 9 * 60, to: 11 * 60 }
export const hours = [9 * 60, 9 * 60 + 30, 10 * 60, 10 * 60 + 30, 11 * 60]

export const clock = (minutes: number) => `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`
export const place = (minutes: number) => `${((minutes - day.from) / (day.to - day.from)) * 100}%`
export const span = (from: number, to: number) => `${((to - from) / (day.to - day.from)) * 100}%`
