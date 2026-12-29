export type ThingState = "show" | "store" | "loan" | "repair"
export type Thing = { id: string; name: string; year: string; photo: string; alt: string; state: ThingState; place: string }

// Sample photos. Put your own in their place.
export const firstThings: Thing[] = [
  { id: "T-014", name: "Lens of the north light", year: "1884", photo: "lens", alt: "The glass lens of a lighthouse", state: "show", place: "Hall 1" },
  { id: "T-031", name: "Ship's barometer", year: "1902", photo: "barometer", alt: "A round brass barometer", state: "show", place: "Hall 1" },
  { id: "T-058", name: "Storm lantern", year: "About 1910", photo: "lantern", alt: "A lit lantern on a rock at dusk", state: "show", place: "Hall 2" },
  { id: "T-077", name: "Harbour buoy, still in use", year: "1988", photo: "buoy", alt: "A yellow buoy at sea", state: "loan", place: "In the bay, until May" },
  { id: "T-092", name: "Station clock, face of glass", year: "1887", photo: "movement", alt: "A large glass clock face seen from behind", state: "repair", place: "Workshop" },
  { id: "T-103", name: "Tea tins of the cook", year: "1898", photo: "tins", alt: "Tea tins on a round tray", state: "store", place: "Shelf 2" },
  { id: "T-118", name: "Harbour office clock", year: "1920", photo: "clock", alt: "A round clock on the front of a building", state: "show", place: "Hall 3" },
  { id: "T-126", name: "Windsock from the pier", year: "1954", photo: "windsock", alt: "An orange and white windsock in the wind", state: "show", place: "Hall 3" },
  { id: "T-140", name: "Enamel galley mug", year: "1930s", photo: "enamel", alt: "A white enamel mug", state: "show", place: "Hall 2" },
]

export const states: { id: ThingState; name: string; note: string }[] = [
  { id: "show", name: "On show", note: "What visitors can see today." },
  { id: "store", name: "In store", note: "Dark, dry and 16 degrees." },
  { id: "loan", name: "Lent out", note: "With other museums for a while." },
  { id: "repair", name: "Being repaired", note: "On the table of the workshop." },
]

export type RowPage = { id: string; name: string; note: string; rows: { name: string; detail: string; end: string; share?: number }[] }
export type Department = { id: string; name: string; pages: RowPage[] }

const page = (id: string, name: string, note: string, rows: [string, string, string, number?][]): RowPage => ({ id, name, note, rows: rows.map(([first, detail, end, share]) => ({ name: first, detail, end, share })) })

export const departments: Department[] = [
  { id: "things", name: "Collection", pages: [] },
  {
    id: "rooms",
    name: "Exhibitions",
    pages: [
      page("now", "Open now", "Two rooms, both until spring.", [["Light over water", "Hall 1, about the north light", "Until 18 April"], ["Letters from the crew", "Hall 3, with voices to listen to", "Until 2 May"]]),
      page("next", "Next", "Walls get painted in the week before.", [["What the tide left", "Hall 2, opens with the school", "9 May"], ["Knots", "Hall 1, bring your own rope", "20 June"]]),
      page("ideas", "Ideas", "Nobody has said no yet.", [["Smells of a harbour", "From Priya", "3 votes"], ["The museum at night", "From Emeka", "8 votes"], ["Everything we never show", "From Saoirse", "11 votes"]]),
    ],
  },
  {
    id: "visitors",
    name: "Visitors",
    pages: [
      page("week", "This week", "1,284 people, 96 more than last week.", [["Tuesday", "Two school classes", "214", 0.55], ["Wednesday", "Rain until noon", "186", 0.48], ["Thursday", "Open until nine", "302", 0.77], ["Friday", "Quiet", "191", 0.49], ["Saturday", "Ship cat day", "391", 1]]),
      page("groups", "Groups", "They pay together and leave together.", [["Hill School, class five", "28 children, 3 adults", "Tue 10:00"], ["Harbour choir", "19 people, want to sing in Hall 1", "Thu 18:00"], ["Retired pilots", "12 people, one ramp", "Fri 14:00"]]),
      page("words", "What they wrote", "From the book at the door.", [["I could hear the sea in the lens", "Anna, 7 years old", "Saturday"], ["More chairs, please", "No name", "Friday"], ["My grandfather is in photo 12", "Olav B.", "Thursday"]]),
    ],
  },
  {
    id: "shop",
    name: "Shop",
    pages: [
      page("shelf", "On the shelf", "What sells is near the door.", [["Postcard, north light", "$2", "340 left"], ["Paper boat kit", "$14", "22 left"], ["Tea towel with knots", "$16", "9 left"]]),
      page("order", "To order", "Send it before Friday.", [["Tea towel with knots", "Always gone by Sunday", "60 pieces"], ["Pencils, blue", "For the school groups", "200 pieces"]]),
    ],
  },
]
