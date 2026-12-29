import { GlobeIcon, LockIcon, UsersIcon } from "lucide-react"

export type Audience = "everyone" | "team" | "me"

export type Profile = {
  photo: string | null
  name: string
  pronouns: string
  handle: string
  title: string
  zone: string
  bio: string
  email: string
  emailFor: Audience
  phone: string
  phoneFor: Audience
  links: string[]
}

export const savedProfile: Profile = {
  photo: null,
  name: "Ines Albrecht",
  pronouns: "she/her",
  handle: "ines",
  title: "Lead translator, German and Portuguese",
  zone: "Europe/Lisbon",
  bio: "I turn museum guides into words people read out loud to each other. Ask me about place names.",
  email: "ines@tolkhuis.example",
  emailFor: "everyone",
  phone: "+351 912 555 014",
  phoneFor: "team",
  links: ["inesalbrecht.example/work"],
}

export const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("")

export const audiences = [
  { value: "everyone", label: "Everyone", icon: GlobeIcon },
  { value: "team", label: "Team only", icon: UsersIcon },
  { value: "me", label: "Only me", icon: LockIcon },
] as const

export const zones = [
  { value: "America/Los_Angeles", label: "Los Angeles" },
  { value: "America/Sao_Paulo", label: "S\u00e3o Paulo" },
  { value: "Europe/Lisbon", label: "Lisbon" },
  { value: "Europe/Berlin", label: "Berlin" },
  { value: "Africa/Nairobi", label: "Nairobi" },
  { value: "Asia/Tokyo", label: "Tokyo" },
]

/** Names other people already use. Your server answers this in a real app. */
export const takenHandles = ["tom", "mara", "admin", "tolkhuis"]

export const maxLinks = 4
export const bioLimit = 160

export type Errors = Partial<Record<string, string>>

const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const looksLikeLink = /^(https?:\/\/)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i

/** One message per field that needs attention, keyed by the id of its input. */
export function findErrors(profile: Profile): Errors {
  const errors: Errors = {}
  if (!profile.name.trim()) errors["profile-name"] = "Enter the name your team knows you by."
  if (profile.handle.length < 3)
    errors["profile-handle"] = "Use at least 3 letters or numbers."
  else if (takenHandles.includes(profile.handle))
    errors["profile-handle"] = `${profile.handle} is taken. Try ${profile.handle}.a or another name.`
  if (profile.bio.length > bioLimit)
    errors["profile-bio"] = `Shorten this by ${profile.bio.length - bioLimit} characters.`
  if (!looksLikeEmail.test(profile.email))
    errors["profile-email"] = "Enter a full address, such as name@company.com."
  profile.links.forEach((link, i) => {
    if (link.trim() && !looksLikeLink.test(link.trim()))
      errors[`profile-link-${i}`] = "Enter a web address, such as example.com/work."
  })
  return errors
}

/** How many fields differ from what is saved. */
export const countChanges = (a: Profile, b: Profile) =>
  (Object.keys(a) as (keyof Profile)[]).filter(
    (key) => JSON.stringify(a[key]) !== JSON.stringify(b[key])
  ).length
