export type PageId = "on" | "soon" | "members" | "visit"

export type Page = {
  id: PageId
  /** The word in the header. */
  label: string
  /** A useful fact, shown next to the word in the phone menu. */
  note: string
  title: string
  text: string
  rows: { name: string; detail: string; value: string }[]
}

export const pages: Page[] = [
  {
    id: "on",
    label: "What's on",
    note: "4 films tonight",
    title: "Tonight, Thursday 14 May",
    text: "Two screens, one bar, no adverts. The film starts at the time on your ticket.",
    rows: [
      { name: "The Salt Road", detail: "Screen 1, 118 min, subtitled", value: "17:45" },
      { name: "Small Hours in Porto", detail: "Screen 2, 94 min", value: "18:20" },
      { name: "A Field Guide to Leaving", detail: "Screen 1, 107 min", value: "20:15" },
      { name: "Night Ferry", detail: "Screen 2, 131 min, last few seats", value: "20:40" },
    ],
  },
  {
    id: "soon",
    label: "Coming soon",
    note: "Until 30 June",
    title: "Coming soon",
    text: "Tickets go on sale at noon, two weeks before the first showing. Members get a day's head start.",
    rows: [
      { name: "The Beekeeper's Year", detail: "With the director, in person", value: "22 May" },
      { name: "Harbour Lights", detail: "New 4K print from the original negative", value: "29 May" },
      { name: "Silent Sunday: Snowbound", detail: "Live piano by Ines Carvalho", value: "7 June" },
    ],
  },
  {
    id: "members",
    label: "Membership",
    note: "From £4 a month",
    title: "Membership",
    text: "Pays for itself on the second visit. Stop whenever you like, from your account page.",
    rows: [
      { name: "One seat", detail: "£7 tickets, any film, any day", value: "£4 a month" },
      { name: "Two seats", detail: "The same, for you and whoever you bring", value: "£7 a month" },
      { name: "Under 26", detail: "£5 tickets, checked once a year", value: "Free" },
    ],
  },
  {
    id: "visit",
    label: "Visit",
    note: "Open until 23:30",
    title: "Visit us",
    text: "11 Tannery Lane, next to the canal bridge. Step-free from the street to both screens.",
    rows: [
      { name: "Monday to Thursday", detail: "Bar opens an hour before the first film", value: "16:45 to 23:30" },
      { name: "Friday and Saturday", detail: "Late showing on Screen 2", value: "13:00 to 01:00" },
      { name: "Sunday", detail: "Parents and babies at 11:00", value: "10:30 to 22:30" },
    ],
  },
]
