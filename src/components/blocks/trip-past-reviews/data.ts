export interface Trip {
  id: string
  name: string
  area: string
  dates: string
  nights: number
  paid: number
  /** File name in the sample photos. Put your own pictures in their place. */
  photo: string
  alt: string
  host: string
  /** How long a review is still possible. */
  open?: string
  review?: { stars: number; text: string; good: string[] }
}

export const TRIPS: Trip[] = [
  { id: "red-pine", name: "Red Pine Cabin", area: "Morrow Lake", dates: "April 22 to 26, 2027", nights: 4, paid: 917, photo: "cabin", alt: "Red-roofed cabin among tall pines beside a lake", host: "Mateo", open: "7 days left to review" },
  { id: "ada", name: "Sloop Ada", area: "Port Harra", dates: "September 11 to 13, 2026", nights: 2, paid: 655, photo: "sail-1", alt: "White sailing boat under full sail at sunset", host: "Mirela", review: { stars: 5, text: "We learned to tie one knot and forgot it by Monday. Mirela let us steer past the skerries.", good: ["The host", "Something to do"] } },
  { id: "harbourmaster", name: "Harbourmaster's House", area: "Port Harra", dates: "December 27, 2025 to January 2, 2026", nights: 6, paid: 1472, photo: "cottage", alt: "Stone house with a white door and six windows", host: "Gethin", review: { stars: 4, text: "Six of us, one table, no arguments. The upstairs shower takes its time.", good: ["Room for everyone", "Warm and dry"] } },
]

export const GOOD = ["The view", "The host", "Quiet", "Clean", "Warm and dry", "Room for everyone", "Something to do"]
export const WORDS = ["", "I would not go back", "It was all right", "Good", "Very good", "One of the best"]
export const SHORTEST = 20
