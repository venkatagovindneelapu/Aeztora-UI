export type UnitState = "let" | "vacant" | "notice" | "late"

export type Unit = {
  id: string
  /** Width in the drawing, out of twelve. */
  span: number
  beds: number
  state: UnitState
  rent: number
  tenant?: string
  until?: string
  /** Days the rent is overdue. */
  overdue?: number
  reminded?: boolean
  listed?: boolean
}

export type Floor = { label: string; units: Unit[] }
export type Building = { id: string; name: string; address: string; ground: string[]; floors: Floor[] }
export type Repair = { id: number; unit: string; building: string; title: string; done: boolean }

const u = (id: string, span: number, beds: number, state: UnitState, rent: number, tenant?: string, until?: string, overdue?: number): Unit => ({ id, span, beds, state, rent, tenant, until, overdue })

export const firstBuildings: Building[] = [
  {
    id: "linden",
    name: "Linden Court",
    address: "12 Linden Road, Bristol",
    ground: ["Lobby", "Bike store", "Paper Mill Café"],
    floors: [
      { label: "5", units: [u("5A", 6, 3, "let", 1980, "Rosalind Achebe", "Aug 2027"), u("5B", 6, 3, "notice", 1950, "Piotr Zielinski", "31 Jan 2027")] },
      { label: "4", units: [u("4A", 4, 2, "let", 1420, "Hugh Pemberton", "Mar 2027"), u("4B", 4, 2, "late", 1420, "Dana Whitlock", "Oct 2027", 9), u("4C", 4, 2, "let", 1440, "Ana Beltrán", "May 2027")] },
      { label: "3", units: [u("3A", 3, 1, "let", 1080, "Kofi Mensah", "Jul 2027"), u("3B", 3, 1, "vacant", 1100), u("3C", 3, 1, "let", 1080, "Elif Demir", "Feb 2027"), u("3D", 3, 1, "let", 1090, "Ruth Garside", "Nov 2027")] },
      { label: "2", units: [u("2A", 3, 1, "let", 1060, "Sam Whitty", "Apr 2027"), u("2B", 3, 1, "let", 1060, "Ivo Marković", "Sep 2027"), u("2C", 3, 1, "late", 1060, "Leah Sutton", "Jun 2027", 3), u("2D", 3, 1, "let", 1075, "Owen Parry", "Dec 2027")] },
      { label: "1", units: [u("1A", 6, 2, "let", 1340, "Nisha and Tom Rao", "Jan 2028"), u("1B", 3, 1, "let", 1040, "Beth Lowry", "May 2027"), u("1C", 3, 1, "vacant", 1050)] },
    ],
  },
  {
    id: "marsh",
    name: "48 Marsh Street",
    address: "48 Marsh Street, Bristol",
    ground: ["Entrance", "Garage"],
    floors: [
      { label: "2", units: [u("Flat 5", 6, 2, "let", 1290, "Carys Ellis", "Jun 2027"), u("Flat 6", 6, 2, "let", 1310, "Mateo Ferrari", "Oct 2027")] },
      { label: "1", units: [u("Flat 3", 6, 2, "notice", 1270, "Joan Whitaker", "28 Feb 2027"), u("Flat 4", 6, 2, "let", 1270, "Tariq Aziz", "Aug 2027")] },
    ],
  },
  {
    id: "foundry",
    name: "The Foundry",
    address: "3 Casting Lane, Bath",
    ground: ["Workshop studios", "Loading bay"],
    floors: [
      { label: "3", units: [u("Loft 7", 12, 3, "let", 2450, "Margit Sandvik", "Mar 2028")] },
      { label: "2", units: [u("Loft 4", 4, 1, "let", 1520, "Deniz Aksoy", "Apr 2027"), u("Loft 5", 4, 1, "vacant", 1540), u("Loft 6", 4, 1, "let", 1520, "Clara Nyström", "Jul 2027")] },
      { label: "1", units: [u("Loft 1", 4, 1, "let", 1480, "Ben Okonjo", "Sep 2027"), u("Loft 2", 4, 1, "late", 1480, "Freya Lund", "Feb 2027", 14), u("Loft 3", 4, 1, "let", 1495, "Ali Rahimi", "Nov 2027")] },
    ],
  },
]

export const firstRepairs: Repair[] = [
  { id: 1, building: "linden", unit: "3C", title: "Shower tap drips", done: false },
  { id: 2, building: "linden", unit: "5A", title: "Balcony door sticks", done: false },
  { id: 3, building: "foundry", unit: "Loft 1", title: "Skylight handle broken", done: false },
  { id: 4, building: "marsh", unit: "Flat 4", title: "Boiler service", done: true },
  { id: 5, building: "linden", unit: "2B", title: "Smoke alarm battery", done: true },
]

export const stateLabels: Record<UnitState, string> = { let: "Let", vacant: "Empty", notice: "Leaving", late: "Rent late" }

export const pounds = (amount: number) => `£${amount.toLocaleString("en-GB")}`
export const unitsOf = (building: Building) => building.floors.flatMap((floor) => floor.units)

/** "Rosalind Achebe" fits a small cell as "R. Achebe". */
export const shortName = (name: string) => {
  const words = name.split(" ")
  return words.length === 2 ? `${words[0][0]}. ${words[1]}` : name
}
