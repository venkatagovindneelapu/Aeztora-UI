export const tags = ["Owners", "Records", "Team", "Public"] as const
export type Tag = (typeof tags)[number]

export type Prompt = {
  id: string
  name: string
  tag: Tag
  /** Blanks look like {{owner}}. With choices they look like {{tone: calm | warm}}. */
  text: string
  starred?: boolean
  uses: number
  /** Days since it was last used. Empty when it is new. */
  daysAgo?: number
  /** Added just now, so it stands at the top until it is used. */
  added?: boolean
}

export const firstPrompts: Prompt[] = [
  {
    id: "diagnosis",
    name: "Explain a diagnosis to an owner",
    tag: "Owners",
    text: "Explain {{diagnosis}} to {{owner}}, whose {{animal: dog | cat | rabbit}} {{pet}} was told about it today. Use plain words and no Latin. Say what it is, what happens next and what {{owner}} can do at home this week. Keep it under 150 words and sound {{tone: calm | warm | direct}}.",
    starred: true,
    uses: 64,
    daysAgo: 0,
  },
  {
    id: "surgery",
    name: "Text the day after surgery",
    tag: "Owners",
    text: "Write a text message to {{owner}} for the day after {{pet}}’s {{operation}}. Ask how the night was, say which signs mean they should call us, and give our number, {{phone}}. Use three short sentences at most.",
    starred: true,
    uses: 41,
    daysAgo: 1,
  },
  {
    id: "discharge",
    name: "Notes to discharge letter",
    tag: "Records",
    text: "Turn my notes into a discharge letter for {{pet}}. Use the headings Done today, Medicine, At home and Next visit. List each medicine with its dose and the last day to give it. If something is missing, ask me before you write.\n\nMy notes: {{notes}}",
    uses: 118,
    daysAgo: 1,
  },
  {
    id: "handover",
    name: "Handover for the night team",
    tag: "Team",
    text: "Make a handover list from the notes below. Give each animal one line with its name, cage, what to watch and the time of the next check. Put the animals that worry {{vet}} most at the top.\n\nNotes: {{notes}}",
    uses: 87,
    daysAgo: 1,
  },
  {
    id: "estimate",
    name: "Talk about the cost of treatment",
    tag: "Owners",
    text: "Help me explain an estimate of {{amount}} for {{treatment}} to {{owner}}. Say what each part pays for and which parts can wait. Offer {{option: monthly payments | a cheaper plan | a second opinion}} without making it sound like a sale.",
    uses: 23,
    daysAgo: 4,
  },
  {
    id: "referral",
    name: "Summary for a specialist",
    tag: "Records",
    text: "Sum up the history of {{pet}} for a {{field: heart | skin | eye | bone}} specialist. Start with what I want to know. Then list the tests with dates and results. One page at most.\n\nWhat I want to know: {{question}}\nThe record: {{record}}",
    uses: 15,
    daysAgo: 9,
  },
  {
    id: "review",
    name: "Answer a bad review",
    tag: "Public",
    text: "Write a public answer to the review below. Thank the person and do not argue. Say nothing about the animal or the visit. Invite them to call {{contact}} and sign as the whole practice.\n\nThe review: {{review}}",
    uses: 6,
    daysAgo: 21,
  },
  {
    id: "waiting-room",
    name: "Poster for the waiting room",
    tag: "Public",
    text: "Write the text for a poster about {{topic}} in {{season: spring | summer | autumn | winter}}. One headline, three tips and one line that says when to call us. A ten year old should understand it.",
    uses: 0,
  },
]

/** What is filled in when the page opens. */
export const firstValues: Record<string, Record<string, string>> = {
  diagnosis: { diagnosis: "early kidney disease", animal: "cat", pet: "Biscuit", tone: "calm" },
}

export function lastUsed({ uses, daysAgo, added }: Prompt) {
  if (added && !uses) return "Just added"
  if (!uses || daysAgo === undefined) return "Never used"
  if (daysAgo === 0) return "Today"
  if (daysAgo === 1) return "Yesterday"
  return `${daysAgo} days ago`
}
