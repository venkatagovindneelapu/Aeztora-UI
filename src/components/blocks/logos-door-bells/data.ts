export type Bell = {
  id: string
  /** The plate next to the button. */
  plate: string
  plateClass: string
  floor: string
  trade: string
} & ({ person: string; role: string; says: string } | { away: string })

/** Invented firms. Give a firm a person and it answers the bell, or a line for when nobody is in. */
export const bells: Bell[] = [
  { id: "ilk", plate: "ILK Architects", plateClass: "font-semibold tracking-tight", floor: "5 left", trade: "Architects", person: "Wanjiru Kamau", role: "ILK Architects", says: "Come up. We close the month on the first now, not on the ninth." },
  { id: "sorrel", plate: "Sorrel & Pym", plateClass: "font-serif italic", floor: "5 right", trade: "Garden design", away: "Gone planting until Thursday. Leave a message, they send their receipts from the van." },
  { id: "tock", plate: "TOCK", plateClass: "font-black tracking-widest", floor: "4 left", trade: "Watch repair", person: "Eero Salmi", role: "Tock", says: "Hold on, I have a spring in my hand. Yes, the books are done. They did themselves." },
  { id: "mezzo", plate: "mezzo voice", plateClass: "font-light", floor: "4 right", trade: "Singing school", person: "Oriane Lefort", role: "Mezzo Voice", says: "Forty-one pupils pay on forty-one days. I stopped keeping the list in my head." },
  { id: "nagel", plate: "Nagel Prints", plateClass: "font-mono font-medium", floor: "3 left", trade: "Screen printing", person: "Reto Nagel", role: "Nagel Prints", says: "Ink on both hands, so I say it to my phone and the bill is written." },
  { id: "dot", plate: "Dotty & Co.", plateClass: "font-bold tracking-tighter", floor: "3 right", trade: "Buttons and lace", away: "At the market, as every Tuesday. The till there and the books here agree by evening." },
  { id: "brine", plate: "Brine", plateClass: "font-serif text-[1.15em]", floor: "2 left", trade: "Pickles by post", person: "Meera Anand", role: "Brine", says: "Two hundred jars a week, three kinds of tax. I press one button in January." },
  { id: "hatch", plate: "HATCH/WORK", plateClass: "font-semibold", floor: "2 right", trade: "Shared desks", person: "Joaquin Reyes", role: "Hatch Work", says: "Everyone here asked what we use. So now the whole house has it." },
]
