export type Outcome = "kept" | "late" | "broken"

export type Vow = { said: string; words: string; outcome: Outcome; after: string }

/** Invented promises of an invented railway, in the order they were made. */
export const vows: Vow[] = [
  { said: "January 2020", words: "Every train has a quiet carriage", outcome: "kept", after: "Since March 2020. It is the last one, always." },
  { said: "March 2020", words: "Tickets can be handed back without a reason", outcome: "kept", after: "61,000 were. We never asked why." },
  { said: "June 2020", words: "No announcement longer than ten seconds", outcome: "kept", after: "The longest so far took nine." },
  { said: "October 2020", words: "Bicycles ride for free", outcome: "kept", after: "Twelve hooks per train, twenty in summer." },
  { said: "February 2021", words: "Wi-Fi in the long tunnel", outcome: "late", after: "Promised for summer, working since December. The mountain is harder than we thought." },
  { said: "April 2021", words: "A person at every station until the last train", outcome: "kept", after: "All 34 stations, also Lower Fenn with nine passengers a day." },
  { said: "July 2021", words: "Prices stay the same for two years", outcome: "kept", after: "They stayed for two years and seven months." },
  { said: "September 2021", words: "Water taps on every platform", outcome: "kept", after: "58 taps. Two freeze in January." },
  { said: "January 2022", words: "We say why a train is late", outcome: "kept", after: "In plain words, within three minutes." },
  { said: "March 2022", words: "Seats with room for long legs", outcome: "kept", after: "Six per carriage, marked in blue." },
  { said: "May 2022", words: "A ramp at every door", outcome: "kept", after: "The driver puts it down. You do not have to book it." },
  { said: "August 2022", words: "Night trains to the coast", outcome: "kept", after: "Fridays and Saturdays, full since the second week." },
  { said: "November 2022", words: "Money back after 30 minutes, without a form", outcome: "kept", after: "It is on your card before you get off." },
  { said: "February 2023", words: "Nine of ten trains on time", outcome: "broken", after: "It was eight of ten. We ran more trains than the old bridge can carry. The new one opens in 2027 and we have stopped promising until then." },
  { said: "April 2023", words: "The café car sells soup", outcome: "kept", after: "Two kinds. The lentil one was a passenger's idea." },
  { said: "June 2023", words: "Dogs get a seat of their own", outcome: "kept", after: "For three dollars, blanket included." },
  { said: "October 2023", words: "New toilets in the old trains", outcome: "late", after: "Four months late. They are very good toilets." },
  { said: "January 2024", words: "School classes ride for one dollar", outcome: "kept", after: "1,140 classes in the first year." },
  { said: "March 2024", words: "All timetables on paper too", outcome: "kept", after: "Free at the counter, large print on request." },
  { said: "July 2024", words: "No screens with adverts", outcome: "kept", after: "The last one came down in August." },
  { said: "November 2024", words: "Drivers choose their own shifts", outcome: "kept", after: "Fewer are ill, and nobody has gone back." },
  { said: "February 2025", words: "Windows you can open", outcome: "kept", after: "The top part, ten centimetres. Enough to wave." },
  { said: "May 2025", words: "Lost things come back within a week", outcome: "kept", after: "Four days on average. One tuba took six." },
]

export const outcomes: { id: Outcome; name: string }[] = [
  { id: "kept", name: "kept" },
  { id: "late", name: "kept late" },
  { id: "broken", name: "broken" },
]
