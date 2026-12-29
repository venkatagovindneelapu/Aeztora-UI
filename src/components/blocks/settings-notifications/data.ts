import { HashIcon, MailIcon, SmartphoneIcon } from "lucide-react"

export const channels = [
  {
    id: "email",
    name: "Email",
    icon: MailIcon,
    target: "petra@lanternhall.example",
  },
  { id: "push", name: "Push", icon: SmartphoneIcon, target: "Pixel 9 and box office tablet" },
  { id: "chat", name: "Chat", icon: HashIcon, target: "#front-of-house" },
] as const

export type ChannelId = (typeof channels)[number]["id"]

export type EventRow = {
  id: string
  name: string
  note?: string
  /** Channels that are on to begin with. */
  on: ChannelId[]
  /** Channels this event can't use. */
  never?: ChannelId[]
  /** Channels that can't be switched off. */
  always?: ChannelId[]
}

export const groups: { name: string; events: EventRow[] }[] = [
  {
    name: "Bookings",
    events: [
      {
        id: "hold",
        name: "Someone asks for a date",
        note: "A promoter puts a hold on the calendar",
        on: ["email", "push", "chat"],
      },
      {
        id: "expiring",
        name: "A hold runs out tomorrow",
        note: "24 hours before the date opens up again",
        on: ["email", "push"],
      },
      {
        id: "confirmed",
        name: "A show is confirmed",
        note: "Contract signed and deposit paid",
        on: ["email", "chat"],
      },
    ],
  },
  {
    name: "Crew",
    events: [
      {
        id: "swap",
        name: "A shift is swapped",
        note: "Two people trade places on a show you run",
        on: ["push"],
      },
      {
        id: "calltime",
        name: "A call time moves",
        note: "Any change on the day of the show",
        on: ["push", "chat"],
      },
      {
        id: "mention",
        name: "You are mentioned",
        note: "In show notes or a comment",
        on: ["email", "push"],
      },
    ],
  },
  {
    name: "Money and account",
    events: [
      {
        id: "overdue",
        name: "An invoice is overdue",
        note: "The first day after it was due",
        on: ["email"],
      },
      {
        id: "summary",
        name: "Weekly box office summary",
        note: "Tickets sold and takings per show",
        on: ["email"],
        never: ["push", "chat"],
      },
      {
        id: "signin",
        name: "New sign-in to your account",
        note: "The email can\u2019t be switched off",
        on: ["email", "push"],
        always: ["email"],
        never: ["chat"],
      },
    ],
  },
]

export type Choices = Record<string, ChannelId[]>

export const defaultChoices: Choices = Object.fromEntries(
  groups.flatMap((group) => group.events.map((event) => [event.id, event.on]))
)

export const digests = [
  { value: "now", label: "As it happens", note: "One email per event" },
  { value: "daily", label: "Every morning", note: "One email at 08:00" },
  { value: "weekly", label: "Every Monday", note: "One email at 08:00" },
]

export const pauses = [
  { value: "hour", label: "For 1 hour", until: "for the next hour" },
  { value: "tomorrow", label: "Until tomorrow at 08:00", until: "until tomorrow at 08:00" },
  { value: "always", label: "Until I turn them back on", until: "until you turn them back on" },
]

/** The slider runs from noon to noon, so a night is one unbroken stretch. 22 is 22:00, 31 is 07:00. */
export const clock = (hour: number) => `${String(hour % 24).padStart(2, "0")}:00`
