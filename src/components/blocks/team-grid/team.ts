export type Team = "maps" | "apps" | "trails" | "office"

export const teams: { id: Team | "all"; label: string }[] = [
  { id: "all", label: "Everyone" },
  { id: "maps", label: "Maps" },
  { id: "apps", label: "Apps" },
  { id: "trails", label: "Trails" },
  { id: "office", label: "Office" },
]

export type Person = {
  name: string
  initials: string
  role: string
  team: Team
  city: string
  /** Used to show what time it is where they are. */
  timeZone: string
  /** One thing they will gladly talk about. */
  ask: string
}

export const people: Person[] = [
  {
    name: "Signe Aaltonen",
    initials: "SA",
    role: "Founder, head of maps",
    team: "maps",
    city: "Helsinki",
    timeZone: "Europe/Helsinki",
    ask: "Contour lines on frozen lakes",
  },
  {
    name: "Rui Tavares",
    initials: "RT",
    role: "Founder, engineering",
    team: "apps",
    city: "Porto",
    timeZone: "Europe/Lisbon",
    ask: "Maps that work with no signal",
  },
  {
    name: "Meera Subramanian",
    initials: "MS",
    role: "Cartographer",
    team: "maps",
    city: "Bengaluru",
    timeZone: "Asia/Kolkata",
    ask: "Naming hills nobody named",
  },
  {
    name: "Callan Whitehorse",
    initials: "CW",
    role: "Trail editor, Americas",
    team: "trails",
    city: "Durango",
    timeZone: "America/Denver",
    ask: "Where the water is in August",
  },
  {
    name: "Elif Kaya",
    initials: "EK",
    role: "iOS and watch",
    team: "apps",
    city: "Porto",
    timeZone: "Europe/Lisbon",
    ask: "Buttons you can press in gloves",
  },
  {
    name: "Tomasz Wrona",
    initials: "TW",
    role: "Trail editor, Europe",
    team: "trails",
    city: "Kraków",
    timeZone: "Europe/Warsaw",
    ask: "Huts that are open in winter",
  },
  {
    name: "Josephine Adu",
    initials: "JA",
    role: "Customer care",
    team: "office",
    city: "Accra",
    timeZone: "Africa/Accra",
    ask: "Refunds, and lost hats",
  },
  {
    name: "Henrik Dahl",
    initials: "HD",
    role: "Android",
    team: "apps",
    city: "Helsinki",
    timeZone: "Europe/Helsinki",
    ask: "Making a battery last a week",
  },
  {
    name: "Ana Belén Cruz",
    initials: "AC",
    role: "Satellite images",
    team: "maps",
    city: "Quito",
    timeZone: "America/Guayaquil",
    ask: "Finding paths under trees",
  },
  {
    name: "Noor Haddad",
    initials: "NH",
    role: "Money and people",
    team: "office",
    city: "Porto",
    timeZone: "Europe/Lisbon",
    ask: "Expenses, before Friday",
  },
  {
    name: "Kiri Tamihana",
    initials: "KT",
    role: "Trail editor, Pacific",
    team: "trails",
    city: "Nelson",
    timeZone: "Pacific/Auckland",
    ask: "River crossings, and when not to",
  },
]

export const roles = [
  {
    title: "Cartographer",
    detail: "Maps team. Anywhere within three hours of Lisbon.",
  },
  {
    title: "Trail editor, Southeast Asia",
    detail: "Trails team. You walk at least twice a month.",
  },
]
