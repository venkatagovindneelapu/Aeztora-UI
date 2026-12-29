import {
  ArrowLeftRightIcon,
  HammerIcon,
  LandmarkIcon,
  PackageIcon,
  PercentIcon,
  ReceiptTextIcon,
  TrainFrontIcon,
  UsersRoundIcon,
  type LucideIcon,
} from "lucide-react"

export type Account = { id: string; name: string; digits: string; balance: number }

export type Kind = "sale" | "materials" | "wages" | "tax" | "travel" | "tools" | "interest" | "move"

export type Payment = {
  id: number
  account: string
  /** Day of December. */
  day: number
  who: string
  note: string
  kind: Kind
  /** Pounds. Negative when money leaves. */
  amount: number
  receipt?: "missing" | "added"
}

export const today = 22

export const kinds: Record<Kind, { label: string; icon: LucideIcon }> = {
  sale: { label: "Sales", icon: ReceiptTextIcon },
  materials: { label: "Materials", icon: PackageIcon },
  wages: { label: "Wages", icon: UsersRoundIcon },
  tax: { label: "Tax", icon: LandmarkIcon },
  travel: { label: "Travel", icon: TrainFrontIcon },
  tools: { label: "Tools", icon: HammerIcon },
  interest: { label: "Interest", icon: PercentIcon },
  move: { label: "Between accounts", icon: ArrowLeftRightIcon },
}

export const firstAccounts: Account[] = [
  { id: "everyday", name: "Everyday", digits: "4471", balance: 18240.55 },
  { id: "wages", name: "Wages", digits: "4472", balance: 12600 },
  { id: "tax", name: "Tax pot", digits: "4473", balance: 9310 },
  { id: "savings", name: "Workshop fund", digits: "4474", balance: 31000 },
]

export const firstPayments: Payment[] = [
  { id: 1, account: "everyday", day: 22, who: "Hotel Aldgate", note: "Invoice 212, eight oak stools", kind: "sale", amount: 3420 },
  { id: 2, account: "everyday", day: 22, who: "Brandt Timber", note: "White oak, 1.4 cubic metres", kind: "materials", amount: -1186.4, receipt: "missing" },
  { id: 3, account: "everyday", day: 21, who: "Northern Rail", note: "Leeds return, site visit", kind: "travel", amount: -48.2, receipt: "missing" },
  { id: 4, account: "everyday", day: 21, who: "Mina Okafor", note: "Deposit for a dining table", kind: "sale", amount: 900 },
  { id: 5, account: "everyday", day: 18, who: "Sharp & Sons", note: "Plane irons, reground", kind: "tools", amount: -64, receipt: "added" },
  { id: 6, account: "everyday", day: 18, who: "Wages", note: "December pay", kind: "move", amount: -6200 },
  { id: 7, account: "wages", day: 18, who: "Everyday", note: "December pay", kind: "move", amount: 6200 },
  { id: 8, account: "everyday", day: 16, who: "Studio Varga", note: "Invoice 209, reception desk", kind: "sale", amount: 7850 },
  { id: 9, account: "everyday", day: 15, who: "Osmo Finishes", note: "Hard wax oil, 10 litres", kind: "materials", amount: -212.75, receipt: "added" },
  { id: 10, account: "tax", day: 14, who: "Everyday", note: "20% of November sales", kind: "move", amount: 2140 },
  { id: 11, account: "everyday", day: 14, who: "Tax pot", note: "20% of November sales", kind: "move", amount: -2140 },
  { id: 12, account: "everyday", day: 11, who: "Brandt Timber", note: "Ash boards, planed", kind: "materials", amount: -540, receipt: "missing" },
  { id: 13, account: "everyday", day: 9, who: "The Fern Rooms", note: "Invoice 207, wall shelves", kind: "sale", amount: 1280 },
  { id: 14, account: "wages", day: 4, who: "Hanna Lindgren", note: "Overtime, November", kind: "wages", amount: -310 },
  { id: 15, account: "savings", day: 3, who: "Interest", note: "November", kind: "interest", amount: 86.2 },
  { id: 16, account: "tax", day: 2, who: "Revenue office", note: "VAT, third quarter", kind: "tax", amount: -4180 },
]

export type View = { id: string; label: string; match: (payment: Payment) => boolean }

/** These read every account at once. */
export const looks: View[] = [
  { id: "in", label: "Money in", match: (p) => p.amount > 0 && p.kind !== "move" },
  { id: "out", label: "Money out", match: (p) => p.amount < 0 && p.kind !== "move" },
  { id: "receipts", label: "Missing receipts", match: (p) => p.receipt === "missing" },
]

const format = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" })
const whole = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 })

/** A real minus sign lines up with the plus. */
export const money = (amount: number) => format.format(amount).replace("-", "−")
export const shortMoney = (amount: number) => whole.format(amount)

export const dayLabel = (day: number) => (day === today ? "Today" : day === today - 1 ? "Yesterday" : `${day} December`)

/** The balance at the end of each day, worked back from what is there now. */
export function history(balance: number, payments: Payment[]) {
  return Array.from({ length: today }, (_, index) => {
    const later = payments.filter((payment) => payment.day > index + 1)
    return balance - later.reduce((sum, payment) => sum + payment.amount, 0)
  })
}
