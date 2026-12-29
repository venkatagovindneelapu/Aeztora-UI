import { BikeIcon, KeyRoundIcon, ParkingCircleIcon, ReceiptTextIcon, UserRoundIcon, WrenchIcon, type LucideIcon } from "lucide-react"

export type Topic = { id: string; name: string; note: string; icon: LucideIcon; items: { question: string; answer: string }[] }

export const topics: Topic[] = [
  {
    id: "unlock",
    name: "Unlocking",
    note: "Green light, pull the pin",
    icon: KeyRoundIcon,
    items: [
      { question: "The light stays red. Why?", answer: "Someone reserved the bike or its battery is under 15%. Take the next one. If all of them are red, the dock is offline and the app shows the nearest one that is not." },
      { question: "Can I unlock without a phone?", answer: "Yes. Hold any contactless card to the post for two seconds. The same card ends the ride." },
      { question: "Can I take two bikes?", answer: "Up to four on one account. Unlock them one after another, and lock each of them at the end." },
      { question: "How long is a reservation?", answer: "Ten minutes, free, three times a day. After that the bike goes back to everybody." },
    ],
  },
  {
    id: "pay",
    name: "Paying",
    note: "$1.20 for half an hour",
    icon: ReceiptTextIcon,
    items: [
      { question: "What does a ride cost?", answer: "$1.20 for the first 30 minutes, then $0.60 for every 15 minutes. A day never costs more than $9." },
      { question: "Why did you hold $20?", answer: "That is a deposit on your first ride, not a charge. Your bank lets it go within three working days." },
      { question: "Is there a monthly pass?", answer: "$14 a month for unlimited half hours. It pays off from the twelfth ride." },
    ],
  },
  {
    id: "ride",
    name: "Riding",
    note: "Where, how far, with whom",
    icon: BikeIcon,
    items: [
      { question: "How far can I go?", answer: "As far as you like, as long as you come back. The motor switches off outside the city line, the pedals do not." },
      { question: "Can a child ride along?", answer: "From 14 on their own bike, with your account. The baskets are for shopping. They hold 12 kilos." },
      { question: "Do I need a helmet?", answer: "The law here does not ask for one. We do. Show the app at the city library and borrow one for free." },
    ],
  },
  {
    id: "park",
    name: "Parking",
    note: "340 docks, no pavements",
    icon: ParkingCircleIcon,
    items: [
      { question: "The dock is full. What now?", answer: "Press Dock full in the app. You get 15 more minutes for free and the way to the nearest free space." },
      { question: "Can I stop at a shop?", answer: "Yes, with the wheel lock. The clock keeps running, and nobody else can take the bike." },
      { question: "I left it on the pavement.", answer: "Go back within the hour and nothing happens. After that we fetch it and charge $8 for the van." },
    ],
  },
  {
    id: "broken",
    name: "Breakdowns",
    note: "Free the moment you tell us",
    icon: WrenchIcon,
    items: [
      { question: "I have a flat tyre.", answer: "Lock the bike where you are, press Report and choose Tyre. The ride ends and costs nothing." },
      { question: "I had a fall.", answer: "Call 112 first if you are hurt. Then ring us, day or night. Every ride is insured, you and the other person too." },
    ],
  },
  {
    id: "account",
    name: "Account",
    note: "One minute to open or close",
    icon: UserRoundIcon,
    items: [
      { question: "I have a new phone.", answer: "Sign in with the same number. Your pass and past rides are there. The old phone is signed out by itself." },
      { question: "How do I close my account?", answer: "Account, then Close. Money left on it is back on your card in a week. We forget your rides after 30 days." },
    ],
  },
]
