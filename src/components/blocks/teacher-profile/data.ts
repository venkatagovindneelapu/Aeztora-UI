import { samplePhoto } from "@/lib/sample-photos"

/** Sample photos. Put your own in their place. */
export const story = [
  { year: "1979", photo: samplePhoto("tide-boats"), alt: "Two wooden fishing boats at a quay", title: "A summer on the crab boats", text: "Fourteen years old and seasick for the first nine days. On the tenth he was allowed to hold the chart." },
  { year: "1988", photo: samplePhoto("storm"), alt: "A wave breaking over a harbour wall with a small lighthouse", title: "The pilot boat", text: "He brought pilots out to ships in all weathers, 31 years and about 11,000 trips. He lost one hat." },
  { year: "2004", photo: samplePhoto("lens"), alt: "The glass lens of a lighthouse seen from inside", title: "The lights go automatic", text: "The last keeper gave him the logbooks. He still reads from them in lesson 6." },
  { year: "2019", photo: samplePhoto("marina"), alt: "Rows of boats in a marina seen from above", title: "A classroom with one table", text: "Six people, one chart. The course you can take today is still that evening, only longer." },
]

export const facts = [
  { value: "31", name: "years on the pilot boat" },
  { value: "2,140", name: "students since 2019" },
  { value: "2 days", name: "until he answers you" },
]

export const courses = [
  { name: "Finding your way at sea", note: "Beginner, 24 lessons", price: "€95", photo: samplePhoto("lighthouse") },
  { name: "Tides and currents", note: "Intermediate, 14 lessons", price: "€70", photo: samplePhoto("low-tide") },
  { name: "Stars at sea", note: "Advanced, 22 lessons", price: "€140", photo: samplePhoto("sail-4") },
]

/** Free places for a talk of 20 minutes. */
export const slots = [
  { day: "Thu", date: "28 Jan", long: "Thursday, 28 January", times: ["17:20", "18:00", "18:40"] },
  { day: "Fri", date: "29 Jan", long: "Friday, 29 January", times: ["09:00"] },
  { day: "Mon", date: "1 Feb", long: "Monday, 1 February", times: ["17:20", "17:40", "19:00", "19:20"] },
  { day: "Tue", date: "2 Feb", long: "Tuesday, 2 February", times: [] },
  { day: "Wed", date: "3 Feb", long: "Wednesday, 3 February", times: ["08:20", "08:40", "18:00"] },
]
