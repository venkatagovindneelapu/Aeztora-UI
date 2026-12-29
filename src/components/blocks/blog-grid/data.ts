import type { CoverName } from "./covers"

export const topics = ["Tides", "Weather", "Boats", "Places"] as const
export type Topic = (typeof topics)[number]

export type Post = {
  slug: string
  cover: CoverName
  topic: Topic
  title: string
  summary: string
  author: string
  initials: string
  date: string
  minutes: number
}

/** Newest first. The first one that passes the filter leads the page. */
export const posts: Post[] = [
  { slug: "harbour-ran-dry", cover: "tide", topic: "Tides", title: "The night the harbour ran dry", summary: "On December 5 the sea went out further than the chart says it can. Our gauge at Penrow kept recording, and so did the people standing on the mud.", author: "Isla Trevanion", initials: "IT", date: "2026-12-17", minutes: 11 },
  { slug: "falling-barometer", cover: "pressure", topic: "Weather", title: "What a falling barometer is really telling you", summary: "It is not the number. It is how fast the number leaves.", author: "Tomasz Wilk", initials: "TW", date: "2026-12-10", minutes: 7 },
  { slug: "cardinal-mark", cover: "buoy", topic: "Boats", title: "Read a cardinal mark in four seconds", summary: "Two cones, one direction, and the side you want to be on.", author: "Priya Raman", initials: "PR", date: "2026-12-03", minutes: 4 },
  { slug: "mewsey-sound", cover: "contours", topic: "Places", title: "Mewsey Sound, one sounding at a time", summary: "A week with a lead line in the narrowest water we cover.", author: "Isla Trevanion", initials: "IT", date: "2026-11-26", minutes: 9 },
  { slug: "moon-is-late", cover: "moon", topic: "Tides", title: "Why the moon is fifty minutes late every day", summary: "The tide table moves because the thing that pulls it moves too. A short lesson with seven moons, one staircase and no equations.", author: "Dafydd Rees", initials: "DR", date: "2026-11-19", minutes: 6 },
  { slug: "old-wind", cover: "swell", topic: "Weather", title: "Swell is old wind", summary: "The waves under you this morning were made off Greenland on Tuesday.", author: "Tomasz Wilk", initials: "TW", date: "2026-11-12", minutes: 8 },
  { slug: "leave-a-berth", cover: "berths", topic: "Boats", title: "Leaving a berth with the wind on your beam", summary: "One spring line, a little patience and nobody shouting.", author: "Priya Raman", initials: "PR", date: "2026-11-05", minutes: 5 },
  { slug: "rule-of-twelfths", cover: "twelfths", topic: "Tides", title: "The rule of twelfths, and where it lies", summary: "Good enough in most harbours. Wrong by a metre in ours.", author: "Dafydd Rees", initials: "DR", date: "2026-10-29", minutes: 6 },
  { slug: "year-of-wind", cover: "wind", topic: "Weather", title: "We logged the wind for a year", summary: "35,040 readings from one mast, and what we got wrong about west.", author: "Tomasz Wilk", initials: "TW", date: "2026-10-22", minutes: 12 },
  { slug: "nine-lines", cover: "hull", topic: "Boats", title: "How to draw a boat in fourteen lines", summary: "A hull is hard to describe and easy to slice. We asked a builder in Tarn to show us the drawing that every plank is cut from.", author: "Priya Raman", initials: "PR", date: "2026-10-15", minutes: 10 },
  { slug: "every-light", cover: "lights", topic: "Places", title: "Every light on this coast has a signature", summary: "Count the dark, not the flash.", author: "Isla Trevanion", initials: "IT", date: "2026-10-08", minutes: 5 },
]

export const mostRead = [
  { slug: "rule-of-twelfths", reads: 18420 },
  { slug: "falling-barometer", reads: 14065 },
  { slug: "every-light", reads: 9310 },
  { slug: "cardinal-mark", reads: 7742 },
].map((item) => ({ ...item, post: posts.find((post) => post.slug === item.slug)! }))

const day = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
})

export const shortDate = (date: string) => day.format(new Date(date))
export const count = new Intl.NumberFormat("en-US")
