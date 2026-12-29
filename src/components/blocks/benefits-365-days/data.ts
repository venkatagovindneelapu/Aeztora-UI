export type Benefit = { id: string; name: string; note: string; life?: boolean; days: number[]; half?: boolean }

/** Day 0 is Friday, 1 January 2027. */
const FIRST_WEEKDAY = 4
const months = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
export const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
export const day = (month: number, date: number) => months.slice(0, month - 1).reduce((sum, length) => sum + length, 0) + date - 1
export const weekday = (index: number) => (index + FIRST_WEEKDAY) % 7
export const LEAD = FIRST_WEEKDAY
export const isWeekend = (index: number) => weekday(index) > 4

const span = (from: number, length: number) => Array.from({ length }, (_, index) => from + index).filter((index) => index < 365 && !isWeekend(index))
const fridays = Array.from({ length: 365 }, (_, index) => index).filter((index) => weekday(index) === 4 && index >= day(6, 1) && index <= day(8, 31))

export const benefits: Benefit[] = [
  { id: "public", name: "Public holidays", note: "If one falls on a weekend, you get the Monday.", days: [day(1, 1), day(3, 26), day(3, 29), day(5, 6), day(5, 17), day(5, 27), day(11, 1), day(12, 27), day(12, 28)] },
  { id: "leave", name: "Your own holiday", note: "30 days. We remind you in May if you have not planned any.", days: [...span(day(2, 8), 5), ...span(day(7, 19), 19), ...span(day(10, 11), 12)] },
  { id: "winter", name: "Closed over winter", note: "The heating goes off and so do we.", days: span(day(12, 20), 12) },
  { id: "friday", name: "Summer Fridays", note: "June to August we stop at noon, so these are half days.", days: fridays, half: true },
  { id: "birthday", name: "Your birthday", note: "Nobody wants to be sung to at work.", days: [day(9, 14)] },
]

export const life: Benefit[] = [
  { id: "child", name: "A child arrives", note: "26 weeks on full pay, for either parent. Holidays in that time are not lost.", life: true, days: span(day(4, 12), 182) },
  { id: "loss", name: "Somebody dies", note: "Ten days. You do not have to say who.", life: true, days: span(day(2, 22), 14) },
  { id: "move", name: "You move house", note: "Two days and the van.", life: true, days: span(day(10, 28), 2) },
  { id: "five", name: "You have been here five years", note: "Six more weeks, all at once.", life: true, days: span(day(8, 9), 42) },
]

export type Mark = { by: string; half: boolean; life: boolean } | null

/** What each day of the year is taken by. The first one that claims a day keeps it. */
export function yearWith(on: string[]): Mark[] {
  const year: Mark[] = Array.from({ length: 365 }, (_, index) => (isWeekend(index) ? { by: "weekend", half: false, life: false } : null))
  for (const benefit of [...benefits, ...life]) {
    if (!on.includes(benefit.id)) continue
    for (const index of benefit.days) if (!year[index] || (year[index]?.half && !benefit.half)) year[index] = { by: benefit.id, half: !!benefit.half, life: !!benefit.life }
  }
  return year
}
export const freeBy = (year: Mark[], id: string) => year.reduce((sum, mark) => sum + (mark?.by === id ? (mark.half ? 0.5 : 1) : 0), 0)
export const worked = (year: Mark[]) => year.reduce((sum, mark) => sum + (mark ? (mark.half ? 0.5 : 0) : 1), 0)
