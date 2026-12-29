export type Answer = { id: string; question: string; short: string; long: string[] }

export const answers: Answer[] = [
  {
    id: "sofa",
    question: "How much exercise do they need?",
    short: "Two walks of twenty minutes, and the sofa in between.",
    long: [
      "People expect an athlete and get a cushion. A greyhound sprints for thirty seconds and then sleeps for eighteen hours. Two walks a day are enough, and in the rain most of them will ask for one.",
      "What they do need is a chance to run flat out once a week. Use a fenced field. We keep a list of 41 of them, with the height of every fence.",
    ],
  },
  {
    id: "cats",
    question: "Can one live with my cat?",
    short: "About four in ten can. We test every dog before you meet it.",
    long: [
      "In their second week with us every dog spends an hour near Gerald, a large cat who has done this for nine years. We write down what happened and you can read it.",
      "If a dog passes, start with a gate between them for ten days. If it does not pass, we will not give it to you, even if you ask nicely.",
    ],
  },
  {
    id: "age",
    question: "How old are they?",
    short: "Mostly two to five. They live until twelve or so.",
    long: [
      "Racing stops early, so you get a young adult who is past the chewing stage. Dogs over eight are with us too. They cost nothing and are usually the first to lean on you.",
    ],
  },
  {
    id: "money",
    question: "What does it cost?",
    short: "$290 to take one home, then about $95 a month.",
    long: [
      "The $290 covers the operation, vaccines, a chip, teeth, a collar that fits a neck wider than a head, and a coat. It is about a third of what we spend.",
      "Monthly: food $54, insurance $33, worm and tick care $8. Teeth are the thing to save for. Plan $400 every second year.",
    ],
  },
  {
    id: "flat",
    question: "I live in a flat. Is that a problem?",
    short: "No. Stairs are, for the first two weeks.",
    long: [
      "They are quiet, they do not shed much, and they rarely bark. But most of them have never seen a staircase. It takes three people, a pocket of cheese and about four evenings to learn.",
    ],
  },
  {
    id: "back",
    question: "What if it does not work out?",
    short: "We take the dog back, on any day, for the rest of its life.",
    long: [
      "No questions that make you feel bad, and no time limit. It happens with one dog in eleven, nearly always in the first month and nearly always because of a cat.",
      "Call Morag first. She solves about half of them on the phone. In the first ninety days we also pay back the $290.",
    ],
  },
]

const words = (texts: string[]) => texts.join(" ").split(/\s+/).length

/** Seconds of reading at a calm 210 words a minute. */
export function readingTime(whole: boolean) {
  const count = answers.reduce((sum, item) => sum + words([item.question, item.short, ...(whole ? item.long : [])]), 0)
  return Math.round((count / 210) * 60)
}
