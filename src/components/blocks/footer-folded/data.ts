export type Fold = { name: string; title: string; text: string; links: { name: string; note: string; href: string }[] }

export const folds: Fold[] = [
  {
    name: "Product",
    title: "Letters, folded and posted",
    text: "Write a letter on your screen. We print it, fold it in three and put it in the post before five.",
    links: [
      { name: "How it works", note: "From send to letterbox in a day", href: "#how" },
      { name: "Paper and print", note: "Four papers, two inks", href: "#paper" },
      { name: "Send a batch", note: "Up to 5,000 from one sheet", href: "#batch" },
      { name: "Registered post", note: "With a signature on arrival", href: "#registered" },
      { name: "Countries", note: "We print in nine of them", href: "#countries" },
      { name: "Prices", note: "From € 1.34 with the stamp", href: "#prices" },
      { name: "Templates", note: "Reminders, notices, thank yous", href: "#templates" },
      { name: "Mail that bounces", note: "What we do with returns", href: "#returns" },
      { name: "What is new", note: "Coloured envelopes", href: "#new" },
    ],
  },
  {
    name: "Build",
    title: "One call, one letter",
    text: "An interface for people who would rather not think about printers.",
    links: [
      { name: "Quick start", note: "A letter in ten lines", href: "#start" },
      { name: "Reference", note: "Every call and answer", href: "#reference" },
      { name: "Test mode", note: "Makes a PDF, prints nothing", href: "#test" },
      { name: "Events", note: "Printed, posted, delivered", href: "#events" },
      { name: "Libraries", note: "Six languages", href: "#libraries" },
      { name: "Limits", note: "100 calls a second", href: "#limits" },
    ],
  },
  {
    name: "Help",
    title: "Someone answers",
    text: "Weekdays from 8:00 to 18:00. Most questions have an answer within the hour.",
    links: [
      { name: "Where is my letter", note: "Look it up by number", href: "#track" },
      { name: "Stop a letter", note: "Possible until 16:30", href: "#stop" },
      { name: "Invoices", note: "Download or change them", href: "#invoices" },
      { name: "Address formats", note: "What each country expects", href: "#addresses" },
      { name: "Write to us", note: "help@drievoud.example", href: "mailto:help@drievoud.example" },
      { name: "Call us", note: "+31 71 555 0166", href: "tel:+31715550166" },
    ],
  },
  {
    name: "About",
    title: "Nineteen people and a folding machine",
    text: "The machine is called Truus. She folds 11,000 sheets an hour and stops for lunch.",
    links: [
      { name: "Our story", note: "Started in a copy shop, 2015", href: "#story" },
      { name: "Paper and trees", note: "Where it all comes from", href: "#trees" },
      { name: "Jobs", note: "Two open: print, support", href: "#jobs" },
      { name: "Press", note: "Photos and facts", href: "#press" },
      { name: "Visit the printers", note: "First Friday of the month", href: "#visit" },
    ],
  },
  {
    name: "Legal",
    title: "The small print, larger",
    text: "Each page starts with a summary of five lines. The summary counts too.",
    links: [
      { name: "Terms", note: "Last changed in March", href: "#terms" },
      { name: "Privacy", note: "Letters are deleted after 30 days", href: "#privacy" },
      { name: "Cookies", note: "One, to keep you signed in", href: "#cookies" },
      { name: "Data agreement", note: "Ready to sign", href: "#data" },
      { name: "Security", note: "Report a hole here", href: "#security" },
      { name: "Accessibility", note: "What works and what does not yet", href: "#accessibility" },
    ],
  },
]
