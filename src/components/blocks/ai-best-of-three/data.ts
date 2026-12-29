export const question = "Tell our tenants the lift is out for two weeks. Kind, but no excuses."

export const models = [
  { id: "A", name: "Fern 3", time: "2.1 s" },
  { id: "B", name: "Slate", time: "4.8 s" },
  { id: "C", name: "Comet mini", time: "0.9 s" },
] as const

export type ModelId = (typeof models)[number]["id"]

export type Part = { id: string; name: string; texts: Record<ModelId, string> }

export const parts: Part[] = [
  {
    id: "opening",
    name: "Opening",
    texts: {
      A: "Dear neighbours, from Monday 11 January the lift in Birch House will stand still for two weeks. We know what that means on the fifth floor.",
      B: "We are writing to inform all residents of Birch House of a planned interruption to the lift service in the coming month.",
      C: "Hello everyone! Quick heads-up: no lift from 11 to 22 January. Sorry in advance for your legs.",
    },
  },
  {
    id: "reason",
    name: "What happens",
    texts: {
      A: "The cable is worn and has to be replaced before the yearly check. It was due in spring. We waited too long, so now it cannot wait.",
      B: "The hoist cable, fitted in 2009, no longer meets the safety margin. Fitters from Nordhus will replace the cable, both pulleys and the door sensor.",
      C: "The cable is old and needs to be changed. Two fitters, ten working days, some noise in the mornings.",
    },
  },
  {
    id: "help",
    name: "What you offer",
    texts: {
      A: "If stairs are hard for you, tell us. We will do what we can to help during these two weeks.",
      B: "A porter is in the hall from 8 to 20 every day. He carries shopping, prams and parcels. For a wheelchair, call us and we book a stair climber.",
      C: "Need a hand with bags? Ring 40 18 and somebody comes down. We also put a chair on every second landing.",
    },
  },
  {
    id: "closing",
    name: "Closing",
    texts: {
      A: "January rent goes down by 5% for everyone above the first floor. You do not have to ask for it. Yours, the house office.",
      B: "We regret the inconvenience and thank you for your understanding. Please address any questions to the property office.",
      C: "Thanks for being patient. We bring cake on the 23rd, on the fifth floor, by lift.",
    },
  },
]
