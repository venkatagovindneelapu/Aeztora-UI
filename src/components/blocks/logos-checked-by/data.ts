export type Certificate = {
  id: string
  name: string
  short: string
  by: string
  checked: string
  until: string
  /** What it means, in one sentence people understand. */
  means: string
  /** What it does not say. This is the line that makes the rest believable. */
  not: string
  /** Waves in the engraving. Every seal has its own. */
  petals: number
  turns: number
}

/** The auditors are invented. Put your own certificates in their place. */
export const certificates: Certificate[] = [
  {
    id: "iso",
    name: "ISO 27001",
    short: "How we run the company",
    by: "Norden Audit, Aarhus",
    checked: "3 March 2026",
    until: "2 March 2029",
    means: "Two auditors spent nine days with us and read who can open what, and what happens when somebody leaves.",
    not: "It looks at the way we work. It does not test the app itself. The next one does.",
    petals: 24,
    turns: 5,
  },
  {
    id: "pen",
    name: "Break-in test",
    short: "How hard it is to get in",
    by: "Two hired hackers, Tallinn",
    checked: "18 June 2026",
    until: "Every June",
    means: "They had three weeks and our source code. They found four small holes and one we are not proud of. All five are closed.",
    not: "A test is one moment. New code goes through the same people within ten days.",
    petals: 9,
    turns: 2,
  },
  {
    id: "soc",
    name: "SOC 2, type II",
    short: "If we do it every day",
    by: "Harrow and Pike, Dublin",
    checked: "30 September 2026",
    until: "30 September 2027",
    means: "Samples from a whole year: 212 log-ins, 40 code changes and every backup. Two samples were late, none were missing.",
    not: "The report is 84 pages long and under a secrecy agreement. We send it within a day.",
    petals: 16,
    turns: 3,
  },
  {
    id: "eu",
    name: "Data stays in the EU",
    short: "Where your files are",
    by: "Privacy office Lindqvist, Malmö",
    checked: "11 January 2026",
    until: "11 January 2027",
    means: "Files, backups and logs are in two halls near Gothenburg. No support person outside the EU can open them.",
    not: "Emails that you send to people elsewhere do leave the EU, of course.",
    petals: 12,
    turns: 5,
  },
  {
    id: "access",
    name: "WCAG 2.2, level AA",
    short: "If everyone can use it",
    by: "Seven testers with disabilities",
    checked: "22 October 2026",
    until: "Every October",
    means: "Every main screen was used with a screen reader, with a keyboard only and at four times the text size.",
    not: "The drawing board does not pass yet. A list of its content does the same job until spring.",
    petals: 36,
    turns: 7,
  },
]
