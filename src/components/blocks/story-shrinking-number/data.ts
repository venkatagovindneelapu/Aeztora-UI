/** Sample story. Every number is calls in one month; `did` is what changed before the next count. */
export const counts = [
  {
    calls: 412,
    month: "January",
    title: "We listened to all of them",
    did: "Two people wrote down what every caller said. 371 of the 412 asked the same thing: why does my kettle drip when I stop pouring?",
    cost: "Nine evenings",
    photo: "gooseneck-spout",
    alt: "Black kettle with a long thin spout, seen from the side",
  },
  {
    calls: 260,
    month: "March",
    title: "A card in the box",
    did: "One card, one drawing: stop with a quick tip back of the hand. People who read it stopped calling. People who throw cards away did not.",
    cost: "€0.04 a box",
    photo: "box",
    alt: "Closed brown cardboard box",
  },
  {
    calls: 118,
    month: "May",
    title: "The spout, four degrees",
    did: "The tip now bends four degrees further down. The last drop runs back inside by itself, so nobody needs the card any more.",
    cost: "€18,400 for the tool",
    photo: "gooseneck",
    alt: "Black kettle with a wooden handle on a table",
  },
  {
    calls: 31,
    month: "July",
    title: "New spouts for old kettles",
    did: "Everyone who had ever called got a new spout by post, with a small key to fit it. 1,940 went out and 1,702 were fitted.",
    cost: "€11,600 with stamps",
    photo: "gooseneck-top",
    alt: "Steel kettle on its base, seen from above",
  },
  {
    calls: 7,
    month: "September",
    title: "Seven calls, none about drips",
    did: "Four wanted a second kettle. Two had dialled the wrong number. One wanted to say that it no longer drips.",
    cost: "Nothing",
    photo: "pour",
    alt: "Coffee being poured into a white cup",
  },
]
export const most = Math.max(...counts.map((item) => item.calls))
