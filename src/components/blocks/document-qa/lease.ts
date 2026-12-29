/** One numbered point. The part in {braces} is what an answer quotes. */
export type Point = { id: string; text: string }

export type Clause = {
  number: number
  title: string
  page: number
  /** What the clause means in plain words, with [2.1] for a source. */
  plain: string
  points: Point[]
}

export const file = {
  name: "Lease, Unit 4 Tannery Yard.pdf",
  title: "Lease of Unit 4, Tannery Yard",
  about: "Tannery Yard Estates to Oda Brandt, signed on 2 May 2026",
  pages: 4,
}

export const clauses: Clause[] = [
  {
    number: 1,
    title: "The unit and the term",
    page: 1,
    plain: "You rent Unit 4 for six years. [1.2] You can run a bakery there with a shop and up to sixteen seats. For anything else you need to ask. [1.3]",
    points: [
      { id: "1.1", text: "The landlord lets Unit 4 to the tenant, together with {the use of the shared yard and the loading bay}." },
      { id: "1.2", text: "{The term is six years, from 1 June 2026 to 31 May 2032.}" },
      { id: "1.3", text: "The tenant may use the unit {as a bakery, with a shop and up to sixteen seats for customers}. Any other use needs the landlord’s written consent." },
    ],
  },
  {
    number: 2,
    title: "Rent",
    page: 1,
    plain: "You pay £1,850 on the first of each month. [2.1] It can go up once, in June 2029, and by 9% at most. [2.2] Paying more than two weeks late costs interest. [2.3]",
    points: [
      { id: "2.1", text: "{The rent is £1,850 a month}, due on the first day of each month." },
      { id: "2.2", text: "{The landlord may review the rent once, on 1 June 2029.} The new rent may not be more than 9% above the old rent." },
      { id: "2.3", text: "{If rent is more than fourteen days late, interest runs on it at 4% above the base rate}, from the day it was due." },
      { id: "2.4", text: "If rent is more than twenty-one days late, {the landlord may end this lease and take back the unit}, after one written reminder." },
    ],
  },
  {
    number: 3,
    title: "Deposit",
    page: 2,
    plain: "You pay £5,550 before you get the keys. [3.1] You get it back within thirty days of leaving, less the cost of any damage. [3.2]",
    points: [
      { id: "3.1", text: "{The tenant pays a deposit of £5,550} before the term starts." },
      { id: "3.2", text: "{The landlord returns the deposit within thirty days of the end of the term}, less the cost of any damage beyond fair wear." },
    ],
  },
  {
    number: 4,
    title: "Repairs",
    page: 2,
    plain: "The landlord looks after the building [4.1] and you look after the inside. [4.2] You also pay a share of the landlord’s costs, up to £2,400 a year. [4.3]",
    points: [
      { id: "4.1", text: "{The landlord keeps the roof, the outside walls, the drains and the yard in good repair.}" },
      { id: "4.2", text: "{The tenant keeps the inside of the unit in good repair}, with its windows, its doors and all equipment the tenant brings in." },
      { id: "4.3", text: "{The tenant pays 12% of the landlord’s yearly cost of repairs and insurance}, and never more than £2,400 a year." },
    ],
  },
  {
    number: 5,
    title: "Alterations",
    page: 3,
    plain: "Ask in writing before you touch gas, wiring or the flue. [5.1] If you hear nothing for twenty-one days, you may go ahead. [5.2]",
    points: [
      { id: "5.1", text: "{The tenant may not change the gas supply, the wiring or the flue without the landlord’s written consent.} The landlord may not refuse without good reason." },
      { id: "5.2", text: "The landlord answers a request {within twenty-one days}. If no answer comes, the request counts as approved." },
      { id: "5.3", text: "At the end of the term {the tenant takes out any alteration and makes good}, unless the landlord agreed in writing that it can stay." },
    ],
  },
  {
    number: 6,
    title: "Hours, noise and deliveries",
    page: 3,
    plain: "You can bake at any hour, with the shop open from 7:00 to 20:00. [6.1] Lorries can come from 6:30 to 19:00, but not on Sundays. [6.2] Nights have to be quiet. [6.3]",
    points: [
      { id: "6.1", text: "{The unit may be in use at any hour}, but the shop may open to customers only from 7:00 to 20:00." },
      { id: "6.2", text: "{Vehicles may load only between 6:30 and 19:00, and not on Sundays.}" },
      { id: "6.3", text: "Between 22:00 and 6:00 {no noise from the unit may be heard in the flats} above Unit 2." },
    ],
  },
  {
    number: 7,
    title: "Ending early",
    page: 4,
    plain: "You have one date on which you can leave early, 31 May 2029. [7.1] The landlord cannot end the lease early unless your rent is very late. [7.3]",
    points: [
      { id: "7.1", text: "{The tenant may end this lease on 31 May 2029 by giving at least six months’ notice in writing.}" },
      { id: "7.2", text: "{The notice only counts if all rent is paid up to the day it is given.}" },
      { id: "7.3", text: "{The landlord may not end this lease early}, except under point 2.4." },
    ],
  },
  {
    number: 8,
    title: "Sharing and selling",
    page: 4,
    plain: "You cannot share the unit or let it to someone else. [8.1] If you sell the bakery, the buyer can take over the lease with the landlord’s consent. [8.2]",
    points: [
      { id: "8.1", text: "{The tenant may not share or sublet the unit.}" },
      { id: "8.2", text: "{The tenant may pass this lease to a buyer of the whole business}, with the landlord’s written consent." },
    ],
  },
]

export const points = clauses.flatMap((clause) => clause.points)

const pointById = new Map(points.map((point) => [point.id, point]))

export function quoteOf(id: string) {
  const text = pointById.get(id)?.text ?? ""
  const quote = /\{(.+?)\}/.exec(text)?.[1] ?? text
  // A quote from the middle of a sentence says so.
  return /^[a-z]/.test(quote) ? `… ${quote}` : quote
}

/** Cuts a point into plain text and its quote. */
export const piecesOf = (point: Point) =>
  point.text.split(/(\{.+?\})/).flatMap((text) =>
    !text ? [] : text.startsWith("{") ? [{ text: text.slice(1, -1), quote: true }] : [{ text, quote: false }]
  )
