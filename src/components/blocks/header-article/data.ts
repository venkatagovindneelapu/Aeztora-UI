import { samplePhoto } from "@/lib/sample-photos"

export const blog = "Small Hours"

export const links = [
  { path: "essays", name: "Essays" },
  { path: "notes", name: "Notes" },
  { path: "index", name: "Index" },
  { path: "about", name: "About" },
]

// The sample article. Your own page brings its own, and the header reads it from there.
export const cover = { photo: samplePhoto("movement"), alt: "A large station clock seen from behind, with a city through the glass" }

export const article = {
  title: "The clock that ran on Sundays",
  lead: "For forty years one man climbed a tower each week to give a town its time. Then he sent me the key.",
  chapters: [
    {
      id: "the-key",
      name: "The key",
      text: [
        "It came in a shoe box, wrapped in a tea towel. A key as long as my hand, with a tag that said Sunday. There was no letter. I knew the name on the back of the box, because everybody in Harwell knew it: Desmond Pike, who looked after the clock.",
        "I rang him. He said his knees had voted, and that the job was mine if I could count to a hundred and forty.",
      ],
    },
    {
      id: "one-hundred-and-forty-turns",
      name: "One hundred and forty turns",
      text: [
        "That is how many turns it takes to lift the weight to the top of the tower. You do them in sets of twenty. Around sixty your shoulder starts a conversation with you. Around a hundred it stops, and you hear the thing itself: a slow wooden step, forward and back, forward and back.",
        "The weight then falls for seven days and eight hours. The eight hours are for snow, and for people who sleep in.",
        "Desmond stood behind me on the first Sunday and said nothing until I was done. Then he took out his own watch and looked at it, not at the clock. The clock was right, he said. It was the watch he had doubts about.",
        "I have done it every week since, except one. I will come to that.",
      ],
    },
    {
      id: "what-the-town-heard",
      name: "What the town heard",
      text: [
        "Nobody looks at the clock. I learned that in the first month. They hear it. The baker starts his second batch at the quarter. A woman on Tanner Street feeds her cat when it strikes six, and the cat, she says, begins to complain at one minute to.",
        "So when it stopped, in February, for nineteen hours, nobody said that the clock had stopped. They said that it had been an odd sort of day.",
      ],
    },
    {
      id: "the-week-i-forgot",
      name: "The week I forgot",
      text: [
        "I was at my sister's. It was a good weekend. On Monday at ten past four, in the queue at the chemist, I felt it before I knew it: the quiet where a quarter should have been.",
        "I ran. A hundred and forty turns, no sets. When I came down Desmond was on the bench with two cups of tea. He had been there since three. I asked why he had not gone up himself.",
        "He said it was not his clock.",
      ],
    },
  ],
}
