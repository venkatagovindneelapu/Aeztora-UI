export type When = "before" | "during" | "after"

export const times: { id: When | "all"; name: string }[] = [
  { id: "all", name: "All" },
  { id: "before", name: "Before" },
  { id: "during", name: "During" },
  { id: "after", name: "After" },
]

export interface Question {
  id: string
  when: When
  ask: string
  answer: string
  by: string
}

export const questions: Question[] = [
  { id: "boat", when: "before", by: "Priya, Bristol", ask: "Do I need a boat?", answer: "No. Everything up to chapter five happens on a table with a chart, a pencil and a compass. If you want to try it for real, any ferry with an open deck will do. Take your compass and nobody will mind." },
  { id: "maths", when: "before", by: "Hollis, Cork", ask: "I was bad at maths. Will I drown?", answer: "You need adding and taking away, and one division. I left school at fifteen and the pilots still let me drive." },
  { id: "phone", when: "before", by: "Femke, Delft", ask: "My phone does all of this. Why learn it?", answer: "It does, until it is wet, flat or wrong. Twice in 31 years I went out for people who had followed a blue dot onto a rock. A phone tells you where you are. This tells you whether to believe it." },
  { id: "late", when: "during", by: "Omar, Hull", ask: "What if I fall behind?", answer: "Nothing. The dates in the plan are yours and you can move them. Most people stay two weeks in chapter three, and they are right." },
  { id: "marking", when: "during", by: "Saoirse, Galway", ask: "How do you mark my chart work?", answer: "You take a photo of the chart and send it. I draw on it in red and send it back within two days. I am strict about pencil thickness." },
  { id: "south", when: "during", by: "Dylan, Hobart", ask: "Does it work south of the equator?", answer: "All of it but the North Star, which you will never see. Lesson 3 has a second version with the Southern Cross." },
  { id: "paper", when: "after", by: "Kirsten, Bergen", ask: "Is this an official licence?", answer: "No. You get a certificate from the school, and it opens no doors by itself. It does cover what the shore-based exam asks, and about half of my students take that exam afterwards." },
  { id: "keep", when: "after", by: "Tomas, Gdynia", ask: "Can I look things up again later?", answer: "Yes, for good. You pay once and the lessons stay in your account, also when I change them." },
]
