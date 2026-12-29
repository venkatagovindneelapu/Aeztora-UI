/** Twenty made-up people. Each one stands for 216 patients. */
export const people = [
  "Annika", "Jonas", "Hanne", "Ewan", "Greta", "Omar", "Leena", "Stellan", "Ada", "Kwame",
  "Meera", "Mateo", "Freya", "Tom", "Esra", "Ravi", "Priya", "Pim", "Grace", "Leo",
]

/** `who` holds places in the list above. */
export const answers = [
  { id: "pain", short: "Walk without pain", text: "walk without pain after six visits", note: "We ask everybody the same question, eight weeks later.", who: [0, 1, 2, 4, 5, 6, 8, 9, 11, 12, 14, 16, 17, 19] },
  { id: "friend", short: "Came through a friend", text: "came because a friend sent them", note: "It is why you see no posters of us in town.", who: [1, 3, 4, 7, 8, 10, 12, 13, 15, 18, 19] },
  { id: "day", short: "Seen the same day", text: "were seen on the day they called", note: "Two rooms stay empty every morning for exactly this.", who: [2, 3, 6, 9, 10, 14, 15, 18] },
  { id: "surgery", short: "Needed an operation", text: "needed an operation in the end", note: "We drove him there. Exercises are not an answer to everything.", who: [5] },
  { id: "gone", short: "Stopped coming", text: "stopped coming, and we do not know why", note: "We write once, and then we leave them in peace.", who: [7, 13] },
]
