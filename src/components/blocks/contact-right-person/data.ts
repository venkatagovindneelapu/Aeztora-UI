export type Topic = {
  id: string
  say: string
  who: string
  role: string
  phone: string
  email: string
  hours: string
  speed: string
  have: string
}

export const topics: Topic[] = [
  { id: "hall", say: "I want to hire the hall", who: "Marguerite Dunn", role: "Runs the diary", phone: "0117 496 0131", email: "hall@tesselstreet.example", hours: "Monday to Thursday, 10 to 4", speed: "Answers the same day", have: "The date, how many people, and if there will be a band." },
  { id: "seat", say: "I could not see the stage", who: "Kwame Asante", role: "Box office", phone: "0117 496 0120", email: "tickets@tesselstreet.example", hours: "Every day from noon", speed: "Money back within a week", have: "Your seat number. It is on the ticket, under the barcode." },
  { id: "school", say: "I teach thirty children", who: "Priya Nair", role: "Schools and workshops", phone: "0117 496 0144", email: "schools@tesselstreet.example", hours: "Tuesday to Friday, after 3", speed: "Answers in two days", have: "Their age, and what they are reading at the moment." },
  { id: "play", say: "I wrote a play", who: "Desmond Hale", role: "Reads every script", phone: "0117 496 0152", email: "scripts@tesselstreet.example", hours: "Thursday, 2 to 6", speed: "Answers in six weeks, always", have: "The first ten pages. Not the whole play, not yet." },
  { id: "press", say: "I write for a paper", who: "Ines Calder", role: "Press and photos", phone: "0117 496 0166", email: "press@tesselstreet.example", hours: "Weekdays, 9 to 6", speed: "Answers within the hour", have: "Your deadline. The real one, please." },
  { id: "stairs", say: "I cannot do stairs", who: "Walter Finch", role: "Front of house", phone: "0117 496 0111", email: "access@tesselstreet.example", hours: "Every day, 11 to 11", speed: "Picks up the phone himself", have: "Nothing. Ring him and he meets you at the side door." },
]
