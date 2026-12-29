import { CompassIcon, HomeIcon, MessageCircleIcon, UserRoundIcon, UsersRoundIcon, type LucideIcon } from "lucide-react"

export interface Place {
  /** The path of the page. A link to it is "#feed". */
  path: string
  name: string
  icon: LucideIcon
  /** How many new things wait there. */
  fresh?: number
}

export const places: Place[] = [
  { path: "feed", name: "Feed", icon: HomeIcon },
  { path: "explore", name: "Explore", icon: CompassIcon },
  { path: "community", name: "Community", icon: UsersRoundIcon },
  { path: "messages", name: "Messages", icon: MessageCircleIcon, fresh: 2 },
]

/** The bar at the bottom of a phone. The new post button stands in the middle. */
export const phonePlaces: Place[] = [places[0], places[1], places[3], { path: "profile", name: "Profile", icon: UserRoundIcon }]

export const me = { name: "Nell Fairlie", handle: "@nellafloat", initials: "NF" }

export interface Found {
  name: string
  note: string
  kind: "People" | "Communities" | "Topics"
  href: string
}

export const everything: Found[] = [
  { name: "Rosa Adeyemi", note: "Potter in Ormsay", kind: "People", href: "#profile" },
  { name: "Owen Tarrant", note: "Walks before breakfast", kind: "People", href: "#profile" },
  { name: "Desmond Pryce", note: "Builds wooden boats", kind: "People", href: "#profile" },
  { name: "Esther Vane", note: "Bakes for forty neighbours", kind: "People", href: "#profile" },
  { name: "Astrid Moen", note: "Swims in cold lakes", kind: "People", href: "#profile" },
  { name: "Kelder Bay Boat Club", note: "1,284 members", kind: "Communities", href: "#community" },
  { name: "Sourdough on Sundays", note: "3,910 members", kind: "Communities", href: "#community" },
  { name: "Ridge Walkers", note: "2,046 members", kind: "Communities", href: "#community" },
  { name: "First light", note: "412 posts this week", kind: "Topics", href: "#explore" },
  { name: "Wood firing", note: "188 posts this week", kind: "Topics", href: "#explore" },
  { name: "Boat repair", note: "263 posts this week", kind: "Topics", href: "#explore" },
]
