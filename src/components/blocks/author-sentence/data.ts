export type Tag = "boat" | "night" | "prize" | "wrong" | "slow"
export type Piece = { year: number; month: string; title: string; minutes: number; tags: Tag[] }

const piece = (year: number, month: string, title: string, minutes: number, ...tags: Tag[]): Piece => ({ year, month, title, minutes, tags })

/** Everything she wrote, oldest first. The numbers in the sentence are counted from this list. */
export const pieces: Piece[] = [
  piece(2018, "Mar", "The bus that skips our stop", 4),
  piece(2018, "Jun", "Who owns the weathercock", 5, "wrong"),
  piece(2018, "Sep", "A day on the dredger", 11, "boat"),
  piece(2018, "Dec", "The choir with eleven basses", 6),
  piece(2019, "Feb", "Ferry, then fog, then ferry", 9, "boat", "night"),
  piece(2019, "May", "Counting the last curlews", 14, "prize"),
  piece(2019, "Jul", "The shop that sells one thing", 5),
  piece(2019, "Nov", "Three in the morning at the fish market", 12, "night"),
  piece(2020, "Jan", "Our bridge is not sinking", 7, "wrong"),
  piece(2020, "Apr", "Letters under the door", 8),
  piece(2020, "Aug", "The boat in the garden", 16, "boat"),
  piece(2020, "Oct", "A dentist for horses", 9),
  piece(2021, "Jan", "Nobody plays the big organ", 10),
  piece(2021, "Apr", "Raising the Anna Maria", 24, "boat", "prize"),
  piece(2021, "Sep", "Last orders in Tull", 7, "night"),
  piece(2021, "Dec", "What the postman knows", 13),
  piece(2022, "Mar", "How a field becomes a car park", 18),
  piece(2022, "Jun", "The man who repairs maps", 8),
  piece(2022, "Aug", "Fourteen hours on the pilot boat", 21, "boat", "night"),
  piece(2022, "Nov", "The price of sand", 19, "prize"),
  piece(2023, "Feb", "A town without a baker", 6),
  piece(2023, "May", "Sixty beehives and one judge", 11),
  piece(2023, "Oct", "The oldest engine still at sea", 15, "boat"),
  piece(2024, "Jan", "Eels, briefly", 3, "wrong"),
  piece(2024, "Apr", "Night train, lower bunk", 10, "night"),
  piece(2024, "Sep", "The lawsuit about the hedge", 12),
  piece(2025, "Feb", "Who paid for the harbour", 34, "prize", "slow"),
  piece(2025, "Jun", "My father's rowing boat", 8, "boat"),
  piece(2025, "Nov", "The museum of lost gloves", 5),
  piece(2026, "Mar", "Every house on Mill Lane", 17),
  piece(2026, "Jul", "The lifeboat's new crew", 13, "boat"),
  piece(2026, "Nov", "One winter with a night nurse", 20, "night"),
]

export const count = (tag: Tag) => pieces.filter((item) => item.tags.includes(tag)).length
