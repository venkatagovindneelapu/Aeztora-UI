import type { Satellite } from "./data"

export type Point = { x: number; y: number }

/** Degrees to a place on the plot: the middle is straight up, the edge is the horizon at 100. */
export function plot(up: number, toward: number): Point {
  const angle = (toward * Math.PI) / 180
  const radius = 100 * (1 - up / 90)
  return { x: radius * Math.sin(angle), y: -radius * Math.cos(angle) }
}

const round = (value: number) => Number(value.toFixed(2))

/** The pass as a smooth curve from horizon to horizon, through its highest point. */
export function pathOf(satellite: Satellite) {
  const from = plot(0, satellite.rise)
  const to = plot(0, satellite.set)
  const top = plot(satellite.top.up, satellite.top.toward)
  const bend = { x: 2 * top.x - (from.x + to.x) / 2, y: 2 * top.y - (from.y + to.y) / 2 }
  const at = (part: number): Point => {
    const rest = 1 - part
    return {
      x: round(rest * rest * from.x + 2 * rest * part * bend.x + part * part * to.x),
      y: round(rest * rest * from.y + 2 * rest * part * bend.y + part * part * to.y),
    }
  }
  /** The curve up to `part`, cut off exactly there. */
  const line = (part: number) => {
    const mid = { x: from.x + (bend.x - from.x) * part, y: from.y + (bend.y - from.y) * part }
    const end = at(part)
    return `M${round(from.x)} ${round(from.y)}Q${round(mid.x)} ${round(mid.y)} ${end.x} ${end.y}`
  }
  return { at, line }
}

/** Everything the cells show about one moment of a pass. `part` runs from 0 to 1. */
export function momentOf(satellite: Satellite, part: number) {
  const point = pathOf(satellite).at(part)
  const up = Math.max(0, 90 * (1 - Math.hypot(point.x, point.y) / 100))
  const toward = (Math.atan2(point.x, -point.y) * 180) / Math.PI
  return {
    point,
    up: Math.round(up),
    toward: (Math.round(toward) + 360) % 360,
    signal: round(3 + 14 * Math.sin((up * Math.PI) / 180)),
    shift: round(shiftAt(satellite, part) * 9.6),
  }
}

/** The pitch of the signal drops as the satellite flies by, fastest at the highest point. From 1 to -1. */
export function shiftAt(satellite: Satellite, part: number) {
  const steep = (0.5 - part) * (4 + satellite.top.up / 7)
  return steep / Math.sqrt(1 + steep * steep)
}
