export type Part = {
  digit: string
  worth: string
  name: string
  place: string
  text: string
  facts: { value: string; label: string }[]
  photo: string
  alt: string
}

// Sample photos. Put your own in their place.
export const parts: Part[] = [
  {
    digit: "4",
    worth: "4,000",
    name: "kettles",
    place: "Thousands",
    text: "Most of them only wanted a new seal and an hour in vinegar. They pay the rent, so that we can say yes to the other three digits.",
    facts: [
      { value: "50 min", label: "on the bench, each" },
      { value: "€18", label: "usual bill" },
      { value: "31", label: "never picked up" },
    ],
    photo: "kettle",
    alt: "An old steel kettle with a black handle",
  },
  {
    digit: "8",
    worth: "800",
    name: "desk lamps",
    place: "Hundreds",
    text: "New cable, new switch, and the dent stays where it is. Every one of them burned on our own bench for a week before it went home.",
    facts: [
      { value: "3 h", label: "on the bench, each" },
      { value: "7 days", label: "on our bench" },
      { value: "€55", label: "usual bill" },
    ],
    photo: "lamp-desk",
    alt: "A desk lamp",
  },
  {
    digit: "2",
    worth: "20",
    name: "tower clocks",
    place: "Tens",
    text: "These we visit. It means a ladder, a flask of tea and a town that is told to check its phone until Friday.",
    facts: [
      { value: "4 days", label: "up the tower, each" },
      { value: "112 m", label: "of rope in total" },
      { value: "1", label: "angry stork" },
    ],
    photo: "movement",
    alt: "A large tower clock seen from inside the tower",
  },
  {
    digit: "7",
    worth: "7",
    name: "barometers",
    place: "Ones",
    text: "We had never opened one, and we said so each time. All seven owners asked if we would have a look anyway.",
    facts: [
      { value: "9 h", label: "on the bench, each" },
      { value: "7 of 7", label: "work again" },
      { value: "€0", label: "we were learning" },
    ],
    photo: "barometer",
    alt: "A brass barometer on a dark wall",
  },
]
