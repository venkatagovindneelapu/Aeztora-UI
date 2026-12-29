export const places = [
  { id: "row", name: "Row to Heron Island", detail: "Four boats, lunch in the grass" },
  { id: "glass", name: "Blow a glass each", detail: "Workshop in the old gasworks" },
  { id: "cheese", name: "Cheese cellar and lunch", detail: "Nine cheeses, one long table" },
  { id: "walk", name: "Night walk in the forest", detail: "With Imre, who knows the owls" },
  { id: "cook", name: "Cook for each other", detail: "Three teams, one oven" },
]
export const nameOf = (id: string) => places.find((place) => place.id === id)?.name ?? ""

/** Every person puts all five in order. */
const ballots: [string, string][] = [
  ["Rhona", "row cook glass cheese walk"],
  ["Tariq", "row walk cheese glass cook"],
  ["Hedda", "row glass walk cheese cook"],
  ["Colm", "row cheese walk cook glass"],
  ["Mika", "row walk glass cook cheese"],
  ["Pilar", "glass cook cheese row walk"],
  ["Emeka", "glass cheese row cook walk"],
  ["Sunniva", "glass walk row cheese cook"],
  ["Hiro", "glass cook cheese walk row"],
  ["Odile", "cheese glass cook row walk"],
  ["Rafael", "cheese cook glass row walk"],
  ["Tove", "cheese row cook walk glass"],
  ["Dafydd", "cheese walk row glass cook"],
  ["Yara", "walk cheese cook glass row"],
  ["Owen", "walk row cheese cook glass"],
  ["Nuala", "cook cheese row glass walk"],
  ["Desmond", "cook glass cheese row walk"],
]
export const others = ballots.map(([name, order]) => ({ name, order: order.split(" ") }))
export const myOrder = ["cook", "cheese", "glass", "row", "walk"]

export type Voter = { name: string; order: string[] }
export type Round = {
  /** Who stands behind each choice that is still in. */
  groups: Record<string, string[]>
  /** The choice that leaves after this round, or nothing when somebody has won. */
  out: string | null
  winner: string | null
}

/** The last one leaves, and its people go to their next choice, until one has more than half. */
export function runRounds(voters: Voter[]): Round[] {
  const rounds: Round[] = []
  let left = places.map((place) => place.id)
  for (;;) {
    const groups: Record<string, string[]> = Object.fromEntries(left.map((id) => [id, []]))
    for (const voter of voters) groups[voter.order.find((id) => left.includes(id)) ?? left[0]].push(voter.name)
    const best = left.reduce((top, id) => (groups[id].length > groups[top].length ? id : top))
    if (groups[best].length > voters.length / 2 || left.length === 2) {
      rounds.push({ groups, out: null, winner: best })
      return rounds
    }
    // When two are equally small, the one with fewer first choices leaves.
    const first = (id: string) => rounds[0]?.groups[id].length ?? groups[id].length
    const last = left.reduce((low, id) => (groups[id].length < groups[low].length || (groups[id].length === groups[low].length && first(id) <= first(low)) ? id : low))
    rounds.push({ groups, out: last, winner: null })
    left = left.filter((id) => id !== last)
  }
}
