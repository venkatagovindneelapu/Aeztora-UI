import { HomeBySix, NoDecks, SayLess, ShowItUgly } from "./faces"

export const posters = [
  {
    id: "say-less",
    title: "Say less",
    Face: SayLess,
    rule: "If a sentence works without a word, the word goes.",
    how: "Every text is read out loud by someone who did not write it. We stop where they breathe.",
    count: "This page had 900 words. Now it has 340.",
  },
  {
    id: "no-decks",
    title: "No decks",
    Face: NoDecks,
    rule: "We show the thing, not slides about the thing.",
    how: "You get a pack in your hand, a page on your phone or a film on the wall. Never slide 47.",
    count: "0 slides sent since March 2019.",
  },
  {
    id: "show-it-ugly",
    title: "Show it ugly",
    Face: ShowItUgly,
    rule: "Wednesday is for work that is not ready.",
    how: "You see it while it can still be changed for free. Polishing the wrong idea is what costs money.",
    count: "6 in 10 ideas die on a Wednesday.",
  },
  {
    id: "home-by-six",
    title: "Home by six",
    Face: HomeBySix,
    rule: "Tired people make beige.",
    how: "The lights go off at six, on a timer that nobody has the code for. Deadlines move before people do.",
    count: "2 late nights in 2026. Both were parties.",
  },
]
