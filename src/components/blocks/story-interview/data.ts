/** A sentence with `key` stays when people ask for the short version. */
export type Sentence = { text: string; key?: boolean }
export type Question = { id: string; ask: string; short: string; answer: Sentence[] }

export const questions: Question[] = [
  {
    id: "before",
    ask: "What did a normal Tuesday look like before?",
    short: "A normal Tuesday",
    answer: [
      { text: "I got up at two." },
      { text: "Not to bake, we have bakers for that, but to count what was left and write the order for the mill by hand." },
      { text: "I was a baker who had not touched dough in four years.", key: true },
      { text: "My daughter once drew the family, and I was the one with the clipboard." },
    ],
  },
  {
    id: "doubt",
    ask: "You said no to us twice. Why?",
    short: "Two times no",
    answer: [
      { text: "Because everybody who sells you software says it takes a day." },
      { text: "Your man said it would take three weeks and that the second one would be horrible.", key: true },
      { text: "It was horrible. We ordered rye for a town of forty thousand." },
      { text: "But he had told me, so I did not feel stupid, I felt on schedule." },
    ],
  },
  {
    id: "change",
    ask: "When did you notice that something had changed?",
    short: "The first sign",
    answer: [
      { text: "There was no bread on the counter at four in the afternoon and nobody was unhappy." },
      { text: "We used to throw away one loaf in six. Now it is one in twenty-three.", key: true },
      { text: "The pig farmer rang to ask if he had done something wrong." },
    ],
  },
  {
    id: "wrong",
    ask: "What does it still get wrong?",
    short: "What is still wrong",
    answer: [
      { text: "Football." },
      { text: "It does not know that the town plays at home, so on those Saturdays I still order myself.", key: true },
      { text: "You have promised me a button. I have written down the date." },
    ],
  },
  {
    id: "advice",
    ask: "What would you tell a baker who is thinking about it?",
    short: "To another baker",
    answer: [
      { text: "Do it in January, never before Easter." },
      { text: "And pick the first morning you will spend at the oven again, and put it in the calendar.", key: true },
      { text: "Otherwise you fill the free hours with more paper. I know people who did." },
    ],
  },
]
