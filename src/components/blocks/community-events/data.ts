/** Sample photos and people. Put your own in their place. June 2025: the first is a Sunday. */
export const month = { name: "June", days: 30, /** Empty places before the first, in a week that starts on Monday. */ before: 6, today: 12 }

export interface Meetup {
  id: string
  day: number
  weekday: string
  time: string
  title: string
  text: string
  place: string
  host: string
  photo: string
  alt: string
  going: string[]
  /** How many said yes, without you. */
  yes: number
  room: number
}

export const meetups: Meetup[] = [
  { id: "swim", day: 13, weekday: "Fri", time: "19:00", title: "Evening swim, tea afterwards", text: "Nine degrees. We go in together and we come out together.", place: "Lake Varrin, east shore", host: "Astrid Moen", photo: "lake", alt: "A still mountain lake that mirrors the peaks", going: ["Astrid Moen", "Owen Tarrant", "Mira Tanaka"], yes: 9, room: 16 },
  { id: "hull", day: 14, weekday: "Sat", time: "9:30", title: "Turning the hull of Wren", text: "Twelve people lift, two people shout. Gloves for everybody who forgets theirs.", place: "The long shed, Kelder Bay", host: "Desmond Pryce", photo: "tide-boats", alt: "Small painted boats tied up in a harbour", going: ["Desmond Pryce", "Ben Okoro", "Siobhan Keel"], yes: 18, room: 20 },
  { id: "knots", day: 18, weekday: "Wed", time: "18:30", title: "Seven knots you will really use", text: "Bring two metres of rope. You leave with a key ring you made yourself.", place: "Club room, upstairs", host: "Siobhan Keel", photo: "sail-1", alt: "A white sailing boat on a calm sea in the evening", going: ["Siobhan Keel", "Grace Lim", "Leo Marsh"], yes: 12, room: 12 },
  { id: "midsummer", day: 21, weekday: "Sat", time: "20:00", title: "Midsummer sail to the lighthouse", text: "Out with the last light, back with the first. Two beds on board for those who give up.", place: "Kelder quay, pontoon B", host: "Joris Bakker", photo: "sail-3", alt: "A two-masted ship at sunset", going: ["Joris Bakker", "Rosa Adeyemi", "Esther Vane"], yes: 21, room: 24 },
  { id: "engines", day: 26, weekday: "Thu", time: "19:00", title: "Old engines, second evening", text: "Gustav takes one apart. We find out together if he can put it back.", place: "The long shed, Kelder Bay", host: "Gustav Ahlgren", photo: "barometer", alt: "A round brass gauge on a machine", going: ["Gustav Ahlgren", "Ben Okoro"], yes: 7, room: 15 },
]
