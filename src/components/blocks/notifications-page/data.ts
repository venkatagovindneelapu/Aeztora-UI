export type Kind = "comment" | "schedule" | "file" | "task"

export type Notice = {
  id: string
  day: string
  time: string
  who: string
  kind: Kind
  /** The words between the person and the thing. */
  did: string
  about: string
  unread?: boolean
  /** Somebody wrote your name. */
  mention?: boolean
  quote?: string
  /** What moved, old value first. */
  moved?: [from: string, to: string]
  file?: { name: string; size: string }
}

export type Ask = {
  id: string
  who: string
  role: string
  title: string
  note: string
  facts: [term: string, detail: string][]
  yes: string
  no: string
  waiting: string
}

export const YOU = "Marguerite Hale"

export const kinds: { id: Kind; label: string; note: string }[] = [
  { id: "comment", label: "Comments", note: "On plans, notes and cues" },
  { id: "schedule", label: "Schedule", note: "Calls and rooms that move" },
  { id: "file", label: "Files", note: "New versions of drawings" },
  { id: "task", label: "Tasks", note: "Done, late or given to you" },
]

export const firstAsks: Ask[] = [
  {
    id: "velvet",
    who: "Ilse Haverkamp",
    role: "Lighting",
    title: "Buy 40 metres of black velvet",
    note: "The borrowed drapes throw the side light back. Two suppliers asked, this is the cheaper one.",
    facts: [
      ["Cost", "$612"],
      ["Left in lighting", "$1,940"],
      ["Order by", "Today, 17:00"],
    ],
    yes: "Approve order",
    no: "Say no",
    waiting: "since 08:15",
  },
  {
    id: "thursday",
    who: "Bastien Roux",
    role: "Stage management",
    title: "Move Thursday\u2019s run to the evening",
    note: "The hall is double booked until four. Everyone but the chorus has said yes.",
    facts: [
      ["From", "Thu 14:00"],
      ["To", "Thu 18:30"],
      ["People called", "23"],
    ],
    yes: "Move the run",
    no: "Keep 14:00",
    waiting: "since yesterday",
  },
  {
    id: "poster",
    who: "Yuki Arai",
    role: "Posters and print",
    title: "Sign off the poster for print",
    note: "The quince branch now runs over the fold. The dates are checked against the box office.",
    facts: [
      ["Copies", "350"],
      ["Paper", "Uncoated, A2"],
      ["To the printer", "Wed 09:00"],
    ],
    yes: "Sign off",
    no: "Not yet",
    waiting: "since Friday",
  },
]

export const firstNotices: Notice[] = [
  { id: "n1", day: "Today", time: "10:42", who: "Bastien Roux", kind: "comment", did: "asked you in", about: "Act two, scene change", unread: true, mention: true, quote: "@Marguerite can the orchard fly out while she is still speaking? It saves us eleven seconds and nobody looks up there." },
  { id: "n2", day: "Today", time: "10:05", who: "Curtain Line", kind: "schedule", did: "moved", about: "Technical rehearsal", unread: true, moved: ["Tue 13:00", "Tue 15:30"] },
  { id: "n3", day: "Today", time: "09:31", who: "Ilse Haverkamp", kind: "file", did: "uploaded a new version of", about: "Lighting plan", unread: true, file: { name: "orchard-lighting-v5.pdf", size: "2.4 MB" } },
  { id: "n4", day: "Today", time: "08:50", who: "Dov Perlman", kind: "task", did: "finished", about: "Repair the trapdoor hinge" },
  { id: "n5", day: "Yesterday", time: "19:16", who: "Nadira Sahin", kind: "comment", did: "replied to you in", about: "Costume notes, Irina", unread: true, mention: true, quote: "Done. The grey coat now closes with hooks, so she can be out of it in four seconds." },
  { id: "n6", day: "Yesterday", time: "16:40", who: "Curtain Line", kind: "schedule", did: "changed the room of", about: "Chorus warm-up", moved: ["Studio B", "Main stage"] },
  { id: "n7", day: "Yesterday", time: "14:08", who: "Yuki Arai", kind: "file", did: "shared", about: "Program, second proof", file: { name: "program-proof-2.pdf", size: "8.1 MB" } },
  { id: "n8", day: "Yesterday", time: "11:22", who: "Dov Perlman", kind: "task", did: "gave you", about: "Check the sight lines from row R" },
  { id: "n9", day: "Friday, December 11", time: "17:55", who: "Oona Kessler", kind: "comment", did: "wrote in", about: "Sound cue 34, the axe", quote: "I tried it with a real tree. The library sound was better. I am a little sad about it." },
  { id: "n10", day: "Friday, December 11", time: "15:12", who: "Curtain Line", kind: "schedule", did: "added a call to", about: "Your Saturday", moved: ["Free", "Fitting, 11:00"] },
  { id: "n11", day: "Friday, December 11", time: "09:20", who: "Nadira Sahin", kind: "task", did: "finished", about: "Order boots for the servants" },
]

export type Tab = "all" | "unread" | "mentions"
export const tabs: { id: Tab; label: string; test: (notice: Notice) => boolean }[] = [
  { id: "all", label: "Everything", test: () => true },
  { id: "unread", label: "Unread", test: (notice) => Boolean(notice.unread) },
  { id: "mentions", label: "Mentions", test: (notice) => Boolean(notice.mention) },
]

export const initials = (name: string) => name.split(" ").map((part) => part[0]).join("").slice(0, 2)
