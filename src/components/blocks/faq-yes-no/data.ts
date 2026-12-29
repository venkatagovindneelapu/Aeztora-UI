export type Verdict = "yes" | "no" | "depends"
export type Rule = { question: string; verdict: Verdict; word: string; reason: string }

export const rules: Rule[] = [
  { question: "Can I bring my dog?", verdict: "yes", word: "Yes", reason: "On a lead, and not inside the tents. There is water at every gate and a quiet field behind the bakery." },
  { question: "Can I bring my own food?", verdict: "yes", word: "Yes", reason: "As much as you can carry. Small stoves are fine on the gravel, not on the grass." },
  { question: "Is there parking?", verdict: "depends", word: "It depends", reason: "Four people in the car: free, next to the gate. Fewer than four: $18 a day at the farm, with a shuttle every 12 minutes." },
  { question: "Can I pay with cash?", verdict: "no", word: "No", reason: "Cards and phones only, at every stall. If you have neither, the ticket desk swaps cash for a wristband." },
  { question: "Can children come?", verdict: "yes", word: "Yes", reason: "Under 12 is free with an adult. Ear defenders are lent out at the first aid hut, no deposit." },
  { question: "Will you refund me if it rains?", verdict: "no", word: "No", reason: "It is a beach in May, so it will rain. If we close a whole day, we pay that day back by itself within a week." },
  { question: "Can I leave and come back?", verdict: "yes", word: "Yes", reason: "Until 22:00, as often as you like. After that the gate only opens outwards." },
  { question: "Can I give my ticket to a friend?", verdict: "yes", word: "Yes", reason: "Change the name in your order until Thursday noon. It costs nothing and takes a minute." },
  { question: "Can I put up a tent?", verdict: "depends", word: "It depends", reason: "On the dune field yes, with a camping ticket at $24. On the beach never, because the tide comes to the wall twice a night." },
  { question: "Can I fly a drone?", verdict: "no", word: "No", reason: "Terns nest behind the stage until July. We take the drone in and you get it back at the gate." },
  { question: "Is it step free?", verdict: "yes", word: "Yes", reason: "Boards run from the car park to both stages. Two beach wheelchairs are free to borrow: write to us before you come." },
  { question: "Can I film the bands?", verdict: "depends", word: "It depends", reason: "With a phone, always. With anything on a tripod, ask at the desk first. Two of the bands have said no this year." },
  { question: "Are there lockers?", verdict: "no", word: "No", reason: "There is a cloakroom instead, $3 a piece, open until one hour after the last song." },
]
