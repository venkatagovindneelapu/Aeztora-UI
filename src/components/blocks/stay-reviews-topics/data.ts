export type Topic = "view" | "quiet" | "beds" | "clean" | "way" | "host"

export const TOPICS: { id: Topic; name: string; score: number; said: number }[] = [
  { id: "view", name: "The view", score: 4.98, said: 141 },
  { id: "host", name: "The host", score: 4.97, said: 97 },
  { id: "quiet", name: "Quiet", score: 4.94, said: 112 },
  { id: "clean", name: "Clean", score: 4.92, said: 64 },
  { id: "beds", name: "Beds", score: 4.81, said: 88 },
  { id: "way", name: "Getting there", score: 4.72, said: 103 },
]

export interface Review {
  name: string
  from: string
  when: string
  stay: string
  stars: number
  /** The text in pieces. A piece with a topic is marked when somebody asks about it. */
  text: { words: string; topic?: Topic }[]
  reply?: string
}

/** Sample reviews from made-up people. */
export const REVIEWS: Review[] = [
  {
    name: "Sanna Lindqvist", from: "Umeå", when: "April 2027", stay: "3 nights in the Easter storm", stars: 5,
    text: [
      { words: "We were cut off for six hours on Saturday and nobody wanted it to end. " },
      { words: "From the lamp room you see the weather coming twenty minutes before it hits the door.", topic: "view" },
      { words: " " },
      { words: "At night there is only the sea and a soft click from the lens.", topic: "quiet" },
      { words: " " },
      { words: "Ingrid sent the tide times every morning without being asked.", topic: "host" },
    ],
  },
  {
    name: "Kwame Asante", from: "Leeds", when: "March 2027", stay: "2 nights", stars: 4,
    text: [
      { words: "Worth every step, and there are 91 of them. " },
      { words: "Do not trust your navigation, it sends you to the wrong pier. Follow the yellow posts instead.", topic: "way" },
      { words: " " },
      { words: "The sofa bed is fine for children, less so for my back.", topic: "beds" },
    ],
    reply: "Thank you, Kwame. The pier is now the first line of the check-in guide, and a new mattress for the sofa came in April.",
  },
  {
    name: "Beatriz Fonseca", from: "Porto", when: "February 2027", stay: "4 nights", stars: 5,
    text: [
      { words: "I came to finish a book and I did. " },
      { words: "No television, no neighbours, no engine for four days.", topic: "quiet" },
      { words: " " },
      { words: "The kitchen was so clean I took a photo of the cutlery drawer.", topic: "clean" },
    ],
  },
  {
    name: "Tomas Reinholt", from: "Bergen", when: "January 2027", stay: "2 nights over New Year", stars: 5,
    text: [
      { words: "The crossing in the dark is not for everyone, but the lantern at the landing was already lit.", topic: "way" },
      { words: " " },
      { words: "Linen dried in the wind smells the way hotels try to smell.", topic: "clean" },
      { words: " We have booked again for next January." },
    ],
  },
  {
    name: "Imani Okoro", from: "Bristol", when: "October 2026", stay: "3 nights with two children", stars: 5,
    text: [
      { words: "Our kids still draw the staircase. " },
      { words: "They slept in the assistants' room, the beds curve along the wall like in a ship.", topic: "beds" },
      { words: " " },
      { words: "Ingrid met us at low tide with a sledge for the bags.", topic: "host" },
      { words: " " },
      { words: "Seals under the kitchen window at breakfast.", topic: "view" },
    ],
  },
  {
    name: "Joris van Loon", from: "Ghent", when: "September 2026", stay: "7 nights", stars: 5,
    text: [
      { words: "A week is the right length: you stop counting tides on day three. " },
      { words: "Sunset on one side, moonrise on the other, same chair.", topic: "view" },
      { words: " " },
      { words: "The ferry was late both ways, plan a buffer.", topic: "way" },
    ],
  },
]
