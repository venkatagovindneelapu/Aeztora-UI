export type Rule = { id: string; name: string; cost: number; price: string; when: string; without: string }

export const rules: Rule[] = [
  { id: "brake", name: "Say it before somebody asks", cost: 118000, price: "€118,000", when: "March 2021. One brake in 700 slipped on wet hills. We wrote to all 1,460 families and changed every brake.", without: "1,460 prams would still be out there, and we would be hoping for dry weather." },
  { id: "chain", name: "One price for everybody", cost: 186000, price: "€186,000", when: "June 2024. A chain with 90 shops wanted a third off. We said no in one line.", without: "We would have one very large customer, and he would decide what a pram looks like." },
  { id: "repair", name: "Mend it, even when new is cheaper", cost: 63500, price: "€63,500", when: "Every year since 2020. Two people at a bench mend wheels that cost less than their hour.", without: "9,200 wheels in a bin, and nobody here who knows why they break." },
  { id: "eve", name: "Nobody packs on Christmas Eve", cost: 41300, price: "€41,300", when: "December 2022. We closed the shop on the 23rd, in the best week of the year.", without: "212 more orders, and Mina alone in the hall until ten at night." },
]
