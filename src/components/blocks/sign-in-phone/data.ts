/** Sample data. In a product the text message comes from your server. */
export const brand = "Tideway"

export type Country = { code: string; name: string; dial: string; /** How the digits are grouped. */ groups: number[]; example: string }

export const countries: Country[] = [
  { code: "PT", name: "Portugal", dial: "+351", groups: [3, 3, 3], example: "912345678" },
  { code: "IE", name: "Ireland", dial: "+353", groups: [2, 3, 4], example: "861234567" },
  { code: "NL", name: "Netherlands", dial: "+31", groups: [1, 4, 4], example: "612345678" },
  { code: "NO", name: "Norway", dial: "+47", groups: [3, 2, 3], example: "91234567" },
]

/** The code in the sample message. */
export const sampleCode = "4071"

/** What people see once they are in: their next boat. */
export const trip = { time: "17:40", pier: "Pier 3, Cais Norte", to: "Barca Velha", seats: "2 adults, 1 bicycle" }

/** Cuts digits into the groups of a country. */
export function group(digits: string, groups: number[]) {
  let at = 0
  return groups.map((size) => {
    const part = Array.from({ length: size }, (_, index) => digits[at + index] ?? "")
    at += size
    return part
  })
}
