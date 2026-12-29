export interface Question {
  id: string
  ask: string
  answer: string
  link: { text: string; href: string }
}

export const questions: Question[] = [
  {
    id: "train",
    ask: "Do you learn from my chats?",
    answer: "No. Your chats, files and voice are never used to teach a model, on any plan. You can delete one chat or all of them, and they are gone from our backups after 30 days.",
    link: { text: "See what is saved", href: "#library" },
  },
  {
    id: "wrong",
    ask: "What if an answer is wrong?",
    answer: "Look in the margin. Every claim that came from somewhere has its source beside it with the exact words. When there is no source, Oriel says that it worked it out itself.",
    link: { text: "Open a sample chat", href: "#chat" },
  },
  {
    id: "stop",
    ask: "How do I stop paying?",
    answer: "Press one button on the usage page. You keep the plan until the end of the month you paid for, and your chats stay readable for as long as you want.",
    link: { text: "Go to usage and plan", href: "#usage" },
  },
  {
    id: "team",
    ask: "Can my whole team use it?",
    answer: "Yes. Make one assistant with your files and rules, then share its link. People who open it can ask, but they cannot read the files behind it unless you allow that.",
    link: { text: "Make an assistant", href: "#assistants" },
  },
  {
    id: "where",
    ask: "Where is my data?",
    answer: "On servers in Porto and Tampere, with a copy in both. It does not leave the European Union, and support staff see a chat only after you send it to them.",
    link: { text: "Compare the plans", href: "#pricing" },
  },
]

export const columns = [
  { title: "Product", links: [["Chat", "#chat"], ["Canvas", "#canvas"], ["Voice", "#voice"], ["Library", "#library"]] },
  { title: "Set up", links: [["Assistants", "#assistants"], ["Pricing", "#pricing"], ["Usage and plan", "#usage"]] },
]
