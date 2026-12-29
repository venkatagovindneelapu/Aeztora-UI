export interface Letter {
  id: string
  title: string
  text: string
  name: string
  place: string
  agree: number
  /** Days since it was printed. */
  age: number
  yours?: boolean
}

export const letters: Letter[] = [
  {
    id: "bell",
    title: "I live at number 14",
    text: "I can hear the bell perfectly well. I do not get up for it because I know who will come, and I like to be fetched. Please print this so she stops worrying about my ears.",
    name: "Agnes Thole",
    place: "Fish Street",
    agree: 412,
    age: 0,
  },
  {
    id: "meadow",
    title: "Give the sea the meadow",
    text: "Kiln Meadow is mine. It floods every March, it grows nothing but rushes, and I would sell it to the sea tomorrow for the price of a decent tractor. Nobody has rung me.",
    name: "Eamon Hale",
    place: "Mill Bank",
    agree: 356,
    age: 1,
  },
  {
    id: "hall",
    title: "The corridor",
    text: "I am ten and I have gymnastics in the corridor. The handstand is the worst because of the coats. I think we should have the wall first and then the hall, but quickly.",
    name: "Isla Brandt",
    place: "Upper Town",
    agree: 298,
    age: 0,
  },
  {
    id: "ardle",
    title: "And what of us?",
    text: "Two summers without an outer quay means two summers without a ferry you can drive onto. We are 600 people. We voted for one councillor. We would like the paper to say that more often.",
    name: "Hollis Marsh",
    place: "Ardle",
    agree: 187,
    age: 2,
  },
  {
    id: "crosses",
    title: "The crosses, solved",
    text: "They are not loaves. My uncle cut them. They are the number of times he asked my aunt to marry him, and there are forty-one because on the forty-second she said yes.",
    name: "Dorothea Quist",
    place: "Kiln Lane",
    agree: 731,
    age: 3,
  },
]

export const LIMIT = 80
