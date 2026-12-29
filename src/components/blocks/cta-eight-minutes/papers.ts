/** What people need, and how long it takes to find when it is not on the table. */
export const papers = [
  { id: "id", name: "Passport or ID card", short: "ID", help: "A driving licence is fine too", minutes: 4 },
  { id: "tax", name: "Tax number", short: "Tax", help: "On any letter from the tax office, top right", minutes: 3 },
  { id: "bill", name: "A bill with your address", short: "Bill", help: "Water, power or phone, from this year", minutes: 2 },
  { id: "phone", name: "A phone with some battery", short: "Phone", help: "You take one picture of your face", minutes: 2 },
]
/** Nobody can skip this part. */
export const TALK = 3
export const LONGEST = papers.reduce((sum, paper) => sum + paper.minutes, TALK)
