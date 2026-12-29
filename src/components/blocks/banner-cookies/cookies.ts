export type CategoryId = "needed" | "counts" | "video" | "offers"

export interface Category {
  id: CategoryId
  name: string
  about: string
  cookies: { name: string; does: string; lasts: string }[]
}

export const categories: Category[] = [
  {
    id: "needed",
    name: "Needed",
    about: "The site breaks without these, so they are always on.",
    cookies: [
      { name: "lp_session", does: "Keeps you signed in", lasts: "Until you close the browser" },
      { name: "lp_basket", does: "Remembers the flour in your basket", lasts: "7 days" },
      { name: "lp_choice", does: "Remembers what you pick here", lasts: "6 months" },
    ],
  },
  {
    id: "counts",
    name: "Visitor counts",
    about: "Tell us which recipes are read to the end. Without your name.",
    cookies: [
      { name: "lp_visit", does: "Counts one visit as one visit", lasts: "30 days" },
      { name: "lp_depth", does: "Notes how far down you read", lasts: "1 day" },
    ],
  },
  {
    id: "video",
    name: "Video",
    about: "Our films play from another company, and it sets its own.",
    cookies: [
      { name: "player_id", does: "Set by the video company to know your browser", lasts: "1 year" },
      { name: "player_volume", does: "Keeps the sound where you left it", lasts: "1 year" },
    ],
  },
  {
    id: "offers",
    name: "Offers",
    about: "Lets our shop show flour you looked at before.",
    cookies: [{ name: "lp_seen", does: "Lists the last ten things you opened", lasts: "14 days" }],
  },
]

export type Choice = Record<CategoryId, boolean>

export const onlyNeeded: Choice = { needed: true, counts: false, video: false, offers: false }
export const everything: Choice = { needed: true, counts: true, video: true, offers: true }

/** "Needed and video" */
export function inWords(choice: Choice) {
  const names = categories.filter((category) => choice[category.id]).map((category) => category.name.toLowerCase())
  if (names.length === categories.length) return "All four kinds"
  const text = names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : `${names[0]} only`
  return text[0].toUpperCase() + text.slice(1)
}

/** One day of a loaf, for the page behind the banner. */
export const timetable = [
  { time: "07:30", step: "Feed the starter", length: "30 min" },
  { time: "13:00", step: "Mix, then leave it alone", length: "1 h" },
  { time: "14:00", step: "Four folds, half an hour apart", length: "2 h" },
  { time: "17:30", step: "Shape and into the basket", length: "20 min" },
  { time: "18:00", step: "Fridge, all night", length: "14 h" },
  { time: "08:00", step: "Score and bake at 250 °C", length: "45 min" },
]
