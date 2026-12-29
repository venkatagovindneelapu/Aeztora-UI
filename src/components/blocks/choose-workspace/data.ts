export type Workspace = {
  id: string
  name: string
  people: number
  /** Reads on after the number of people: "14 people, opened today". */
  opened: string
  /** Asked to join, but nobody there has said yes. */
  waiting?: boolean
}

export type Invitation = {
  id: string
  name: string
  people: number
  from: string
}

export const account = { name: "Amara", email: "amara@lanternworks.co" }

/** Last opened first, so most people only need one click. */
export const initialWorkspaces: Workspace[] = [
  { id: "lantern", name: "Lantern Works", people: 14, opened: "opened today" },
  {
    id: "ostrava",
    name: "Ostrava Housing Co-op",
    people: 38,
    opened: "opened yesterday",
  },
  {
    id: "field-notes",
    name: "Field Notes Press",
    people: 6,
    opened: "opened 12 December",
  },
  {
    id: "riverside",
    name: "Riverside School Parents",
    people: 52,
    opened: "opened in October",
  },
  { id: "amara", name: "Amara's own", people: 1, opened: "opened in August" },
]

export const initialInvitations: Invitation[] = [
  { id: "haddad", name: "Haddad Bakeries", people: 21, from: "Karim Haddad" },
  { id: "tidal", name: "Tidal Survey", people: 9, from: "Signe Aune" },
]

export const regions = [
  { value: "eu", label: "Frankfurt, Germany" },
  { value: "us", label: "Ohio, United States" },
  { value: "au", label: "Sydney, Australia" },
]

export const domain = account.email.split("@")[1]

export const people = (count: number) =>
  count === 1 ? "Only you" : `${count} people`

/** "Ostrava Housing Co-op" gives "OH". */
export function initialsOf(name: string) {
  const [first, second] = name.trim().split(/\s+/)
  return (second ? first[0] + second[0] : first.slice(0, 2)).toUpperCase()
}

/** Takes the code out of a whole invite link, so people can paste either. */
export const codeFrom = (text: string) =>
  text.trim().split(/[/?#]/).filter(Boolean).pop()?.toLowerCase() ?? ""

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** These three stand in for your own requests. Nothing is sent. */
export async function openWorkspace() {
  await wait(1100)
}

export async function createWorkspace(name: string): Promise<Workspace> {
  await wait(1200)
  return { id: `new-${name}`, name, people: 1, opened: "just created" }
}

/** Here, codes that start with "x" belong to nobody and all others are right. */
export async function askToJoin(code: string): Promise<Workspace | null> {
  await wait(1000)
  if (code.startsWith("x")) return null
  return {
    id: "harbour",
    name: "Harbour Choir",
    people: 27,
    opened: "Waiting for an admin",
    waiting: true,
  }
}
