export type Bell = {
  id: string
  floor: string
  plate: string
  who: string
  role: string
  /** True while somebody is there. Work it out from your own hours. */
  home: boolean
  says: string[]
  way: string
  phone: string
  email: string
  hours: string
}

export const bells: Bell[] = [
  { id: "roof", floor: "5", plate: "Photo studio", who: "Kamil Brandt", role: "Hires out the studio", home: false, says: ["Nobody up here today.", "We are out with a client until Thursday."], way: "Lift to 5, then up the iron stairs", phone: "020 7946 0155", email: "studio@orrery.example", hours: "Thursday and Friday, 10 to 18" },
  { id: "press", floor: "4", plate: "Press and talks", who: "Imani Holt", role: "Interviews, pictures, speakers", home: true, says: ["Hello, Imani here.", "If you have a deadline today, say that first."], way: "Lift to 4, glass door on the left", phone: "020 7946 0144", email: "press@orrery.example", hours: "Every weekday, 8 to 18" },
  { id: "projects", floor: "3", plate: "New projects", who: "Stellan Voss", role: "First talks, prices, dates", home: true, says: ["Yes, come up.", "Bring the drawing if you have one. A bad one is fine."], way: "Lift to 3, follow the smell of glue", phone: "020 7946 0133", email: "projects@orrery.example", hours: "Every weekday, 9 to 17" },
  { id: "money", floor: "2", plate: "Bills and orders", who: "Petra Lindqvist", role: "Pays and gets paid", home: true, says: ["Second floor, good morning.", "Have the number on the bill ready. It starts with OR."], way: "Stairs to 2, first door on the right", phone: "020 7946 0122", email: "bills@orrery.example", hours: "Monday to Thursday, 9 to 15" },
  { id: "jobs", floor: "1", plate: "Jobs", who: "Tariq Boman", role: "Reads every application", home: false, says: ["I am at lunch.", "Put your letter through the slot, I read them all at three."], way: "Stairs to 1, second door", phone: "020 7946 0111", email: "jobs@orrery.example", hours: "Every weekday, 10 to 16" },
  { id: "parcels", floor: "0", plate: "Parcels and models", who: "Ottilie Marsh", role: "Runs the workshop door", home: true, says: ["Hold the door, it is heavy.", "Parcels go on the green table. I sign for all of them."], way: "Straight on, through the yard", phone: "020 7946 0100", email: "parcels@orrery.example", hours: "Every weekday, 7 to 16" },
]
