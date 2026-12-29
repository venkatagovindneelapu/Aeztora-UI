export type Entry = { question: string; answer: string }
export type Topic = { id: string; name: string; entries: Entry[] }

export const topics: Topic[] = [
  {
    id: "signing",
    name: "Signing",
    entries: [
      {
        question: "Do I need an account to sign?",
        answer:
          "No. Open the link in your email, read the document and sign. We send you a finished copy, and that's the last you hear from us.",
      },
      {
        question: "Can I sign on my phone?",
        answer:
          "Yes. Turn it sideways for more room to draw, or type your name and pick a handwriting style. Both count the same.",
      },
      {
        question: "I made a mistake. Can I undo it?",
        answer:
          "Until you press Finish, tap any field to change it. After that, ask the sender to void the document and send a new one.",
      },
      {
        question: "How do I say no?",
        answer:
          "Choose More, then Decline. You can add a reason. The sender is told at once and nobody else can sign.",
      },
    ],
  },
  {
    id: "sending",
    name: "Sending",
    entries: [
      {
        question: "Which files can I send?",
        answer:
          "PDF, Word and Pages files up to 40 MB each. We turn them into a PDF first, so check the page breaks before you send.",
      },
      {
        question: "Can people sign in a set order?",
        answer:
          "Yes. Turn on Signing order and drag people into place. Each person gets the email only when the one before has signed.",
      },
      {
        question: "What happens if someone forgets?",
        answer:
          "We remind them after 3 days and again after 7. You can change both, or switch reminders off for one person.",
      },
      {
        question: "Can I send the same contract to many people?",
        answer:
          "Save it as a template, then upload a spreadsheet with one row for each person. Up to 500 go out in one batch.",
      },
    ],
  },
  {
    id: "law",
    name: "Law and safety",
    entries: [
      {
        question: "Is this legally binding?",
        answer:
          "In the EU, the UK, the US and most other countries, yes, for almost every business contract. Wills and some property deeds still need ink.",
      },
      {
        question: "How do you know who signed?",
        answer:
          "By email link at least. You can also ask for a text code or a passport check. Every step is written to the audit page.",
      },
      {
        question: "Where are documents kept?",
        answer:
          "In Frankfurt or Ohio, whichever you choose when you sign up. Files are encrypted, and each account has its own key.",
      },
      {
        question: "Can I prove a document wasn't changed?",
        answer:
          "Drop the PDF on our check page, even without an account. It tells you if a single character moved since the last signature.",
      },
    ],
  },
  {
    id: "money",
    name: "Paying",
    entries: [
      {
        question: "What counts as one document?",
        answer:
          "One envelope you send, however many files and signers are in it. Drafts and voided documents don't count.",
      },
      {
        question: "What if I send more than my plan allows?",
        answer:
          "Nothing stops. Each extra document costs $1.20 on your next bill, and we email you at 80% and at 100%.",
      },
      {
        question: "Can I cancel halfway through a year?",
        answer:
          "Yes. We pay back the full months you haven't used. Your signed documents stay open to download for 90 days.",
      },
      {
        question: "Is there a free plan?",
        answer:
          "Three documents a month, for as long as you like. No card, and nothing of ours printed on your pages.",
      },
    ],
  },
]

const plain = (text: string) =>
  text.toLowerCase().replaceAll("'", "").normalize("NFD").replace(/\p{M}/gu, "")

/** Keeps the entries that hold every word that was typed, in any order. */
export function searchTopics(query: string): Topic[] {
  const words = plain(query).split(/\s+/).filter(Boolean)
  if (!words.length) return topics
  return topics
    .map((topic) => ({
      ...topic,
      entries: topic.entries.filter((entry) => {
        const text = plain(`${topic.name} ${entry.question} ${entry.answer}`)
        return words.every((word) => text.includes(word))
      }),
    }))
    .filter((topic) => topic.entries.length > 0)
}
