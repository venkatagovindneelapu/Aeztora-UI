export interface Settings {
  name: string
  email: string
  speed: "kn" | "kmh"
  distance: "nm" | "km"
  temperature: "c" | "f"
  weight: "t" | "lb"
  clock: "24" | "12"
  zone: "0" | "1" | "2"
  week: "mon" | "sun"
  currency: "EUR" | "GBP" | "USD"
}

export const first: Settings = { name: "Skerry Line", email: "desk@skerryline.example", speed: "kn", distance: "nm", temperature: "c", weight: "t", clock: "24", zone: "0", week: "mon", currency: "EUR" }

export interface Choice {
  id: Exclude<keyof Settings, "name" | "email">
  label: string
  options: { value: string; label: string }[]
}

export const groups: { title: string; note: string; choices: Choice[] }[] = [
  {
    title: "Units",
    note: "Used on every screen and in every report. Ships can keep their own.",
    choices: [
      { id: "speed", label: "Speed", options: [{ value: "kn", label: "Knots" }, { value: "kmh", label: "km/h" }] },
      { id: "distance", label: "Distance", options: [{ value: "nm", label: "Nautical miles" }, { value: "km", label: "Kilometres" }] },
      { id: "temperature", label: "Temperature", options: [{ value: "c", label: "°C" }, { value: "f", label: "°F" }] },
      { id: "weight", label: "Weight", options: [{ value: "t", label: "Tonnes" }, { value: "lb", label: "Pounds" }] },
    ],
  },
  {
    title: "Time and money",
    note: "Sailing times are kept in UTC and only shown in your zone.",
    choices: [
      { id: "clock", label: "Clock", options: [{ value: "24", label: "20:02" }, { value: "12", label: "8:02 pm" }] },
      { id: "zone", label: "Time zone", options: [{ value: "0", label: "UTC" }, { value: "1", label: "UTC+1" }, { value: "2", label: "UTC+2" }] },
      { id: "week", label: "Week starts on", options: [{ value: "mon", label: "Monday" }, { value: "sun", label: "Sunday" }] },
      { id: "currency", label: "Currency", options: [{ value: "EUR", label: "EUR" }, { value: "GBP", label: "GBP" }, { value: "USD", label: "USD" }] },
    ],
  },
]

const number = (value: number, digits = 0) => value.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })
/** Sample rates. Take the real ones from your bank. */
const rates = { EUR: 1, GBP: 0.86, USD: 1.09 }
const zones = { "0": "UTC", "1": "UTC+1", "2": "UTC+2" }

function time(settings: Settings, minutes: number) {
  const local = (minutes + Number(settings.zone) * 60) % 1440
  const hour = Math.floor(local / 60)
  const rest = String(local % 60).padStart(2, "0")
  return settings.clock === "24" ? `${String(hour).padStart(2, "0")}:${rest}` : `${hour % 12 || 12}:${rest} ${hour < 12 ? "am" : "pm"}`
}

/** One real sailing, written the way the settings say. */
export const example: { label: string; write: (settings: Settings) => string }[] = [
  { label: "Speed", write: (s) => (s.speed === "kn" ? "13.1 kn" : `${number(13.1 * 1.852, 1)} km/h`) },
  { label: "Still to go", write: (s) => (s.distance === "nm" ? "74 nm" : `${number(74 * 1.852)} km`) },
  { label: "Arrives", write: (s) => `${time(s, 20 * 60 + 2)} ${zones[s.zone]}` },
  { label: "Trailer RT 2211", write: (s) => (s.temperature === "c" ? "3.4 °C" : `${number(3.4 * 1.8 + 32, 1)} °F`) },
  { label: "Weight", write: (s) => (s.weight === "t" ? "36.6 t" : `${number(36600 * 2.20462)} lb`) },
  { label: "Value", write: (s) => (55800 * rates[s.currency]).toLocaleString("en-US", { style: "currency", currency: s.currency, maximumFractionDigits: 0 }) },
]

export const labels: Record<keyof Settings, string> = { name: "Company name", email: "Answers go to", speed: "Speed", distance: "Distance", temperature: "Temperature", weight: "Weight", clock: "Clock", zone: "Time zone", week: "Week starts on", currency: "Currency" }

/** The words for a value, for the list of changes. */
export const say = (key: keyof Settings, value: string) => groups.flatMap((group) => group.choices).find((choice) => choice.id === key)?.options.find((option) => option.value === value)?.label ?? value
