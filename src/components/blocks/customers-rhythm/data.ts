/* Days are counted from today: 0 is today, -30 a month ago. A server would send real dates. */
export type Order = { day: number; kilos: number }
export type Cafe = { id: string; name: string; person: string; place: string; phone: string; price: number; orders: Order[]; note?: string }

export const TODAY = Date.UTC(2026, 8, 14)
export const FROM = -119
export const TO = 21

const DAY = 86_400_000
const formats: Record<string, Intl.DateTimeFormat> = {
  long: new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" }),
  short: new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" }),
}
export const dateOf = (day: number, style: "long" | "short" = "short") => formats[style].format(new Date(TODAY + day * DAY))
export const at = (day: number) => ((day - FROM) / (TO - FROM)) * 100
export const months = [
  { name: "Jun", day: -105 },
  { name: "Jul", day: -75 },
  { name: "Aug", day: -44 },
  { name: "Sep", day: -13 },
  { name: "Oct", day: 17 },
]

const orders = (days: number[], kilos: number[]): Order[] => days.map((day, index) => ({ day, kilos: kilos[index % kilos.length] }))

export const cafes: Cafe[] = [
  { id: "larch", name: "Larch & Linen", person: "Ottilie Brandt", place: "Weir Street", phone: "555 0142", price: 21, orders: orders([-117, -103, -89, -76, -62, -47, -34], [18, 20, 18, 22]), note: "Asked about oat milk prices in July" },
  { id: "corner", name: "The Corner Ferry", person: "Kwame Asante", place: "Ferry Quay", phone: "555 0117", price: 19, orders: orders([-118, -111, -104, -96, -90, -83, -76, -69, -61, -55, -48, -40, -34, -27, -20, -13, -6], [30, 28, 34]) },
  { id: "nine", name: "Nine Tables", person: "Hedda Falk", place: "Old Market", phone: "555 0168", price: 22, orders: orders([-112, -91, -70, -48, -27, -5], [12, 14]) },
  { id: "press", name: "Press Room", person: "Rafael Couto", place: "Station Yard", phone: "555 0133", price: 20, orders: orders([-116, -106, -97, -86, -77, -66, -57, -47], [24, 26, 20]), note: "New barista since August" },
  { id: "salt", name: "Saltbox", person: "Imogen Leary", place: "Harbour Row", phone: "555 0125", price: 23, orders: orders([-114, -100, -85, -71, -58, -43, -30, -15, -2], [16, 15, 18]) },
  { id: "moth", name: "Moth Books & Coffee", person: "Yusuf Demir", place: "Lantern Lane", phone: "555 0190", price: 22, orders: orders([-109, -81, -54, -25], [10, 12]) },
  { id: "quarry", name: "Quarry Canteen", person: "Lucinda Hale", place: "Upper Works", phone: "555 0151", price: 17, orders: orders([-119, -112, -105, -98, -91, -84, -77, -70, -63, -56, -49, -42, -35, -28, -21, -14, -7], [40, 38, 44]) },
  { id: "plum", name: "Plum Duff Bakery", person: "Teodor Wiśnik", place: "Mill Bridge", phone: "555 0176", price: 20, orders: orders([-115, -98, -82, -65, -49, -31], [22, 20]) },
  { id: "attic", name: "The Attic", person: "Sunita Rao", place: "Canal Side", phone: "555 0109", price: 24, orders: orders([-110, -88, -67, -45, -22, -1], [8, 9]) },
  { id: "row", name: "Rowing Club Bar", person: "Calum Petrie", place: "Boat Sheds", phone: "555 0184", price: 18, orders: orders([-102, -72, -41, -12], [14, 18]) },
]

/** The middle gap between two orders: one late order does not change it. */
export function usualGap(cafe: Cafe) {
  const gaps = cafe.orders.slice(1).map((order, index) => order.day - cafe.orders[index].day).sort((a, b) => a - b)
  return gaps[Math.floor(gaps.length / 2)] ?? 14
}
export const lastOf = (cafe: Cafe) => cafe.orders[cafe.orders.length - 1]
export const nextDay = (cafe: Cafe) => lastOf(cafe).day + usualGap(cafe)
/** Late once the next order is more than a third of the usual gap overdue. */
export const lateBy = (cafe: Cafe) => (-nextDay(cafe) > usualGap(cafe) / 3 ? -nextDay(cafe) : 0)
export function perMonth(cafe: Cafe) {
  const kilos = cafe.orders.reduce((sum, order) => sum + order.kilos, 0) / cafe.orders.length
  return Math.round((kilos * cafe.price * 30) / usualGap(cafe) / 10) * 10
}
export const money = (value: number) => "$" + value.toLocaleString("en-US")
