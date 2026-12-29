export type Fact = {
  id: string
  label: string
  value: string
  question: string
  answer: string
  rows?: { name: string; value: string }[]
  note?: string
}

export const facts: Fact[] = [
  {
    id: "rent",
    label: "Rent",
    value: "$1,480 a month",
    question: "What is in the rent, and what is not?",
    answer: "Heating, water, bins, the lift and the cleaner on the stairs are in it. Electricity and internet are yours, and you choose who from.",
    rows: [
      { name: "Flat", value: "$1,265" },
      { name: "Heating and water", value: "$148" },
      { name: "Stairs, lift, bins", value: "$67" },
      { name: "Together", value: "$1,480" },
    ],
    note: "The rent can change once a year, in July, by no more than 3%.",
  },
  {
    id: "deposit",
    label: "Deposit",
    value: "$2,960",
    question: "When do I get my deposit back?",
    answer: "Within 14 days of handing in the keys. We walk through the flat together on the last day and write down on paper what we both see.",
    rows: [
      { name: "Nail holes, faded paint", value: "Free" },
      { name: "A broken blind", value: "$45" },
      { name: "A lost key", value: "$30" },
    ],
    note: "Last year 61 of 66 tenants got all of it back.",
  },
  {
    id: "stay",
    label: "Shortest stay",
    value: "6 months",
    question: "What if I have to leave earlier?",
    answer: "Find someone who takes over the contract, or let us find them for $180. You pay rent until the day they move in, and not a day longer.",
    note: "On average that takes 17 days.",
  },
  {
    id: "notice",
    label: "Notice",
    value: "1 month",
    question: "How do I give notice?",
    answer: "By email to the office, on any day of the month. You do not have to say why. You get an answer with the date of the last walk through within two working days.",
  },
  {
    id: "pets",
    label: "Pets",
    value: "One, up to 12 kg",
    question: "Does a cat need permission?",
    answer: "One cat or a small dog does not. Tell us the name, so the caretaker knows who is looking at him from the window. For two animals or a large dog, ask first.",
    note: "Fish do not count. Drums do.",
  },
  {
    id: "work",
    label: "Painting",
    value: "Allowed",
    question: "Can I paint, drill and put up shelves?",
    answer: "Paint in any colour, drill wherever there is no pipe. The plan of the pipes hangs inside the meter cupboard. Leave walls in a light colour when you go.",
    note: "Kitchen and bathroom stay as they are.",
  },
]
