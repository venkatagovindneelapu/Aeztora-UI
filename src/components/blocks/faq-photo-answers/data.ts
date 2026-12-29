import { samplePhoto } from "@/lib/sample-photos"

export type PhotoAnswer = { question: string; photo: string; alt: string; answer: string; fact: string; factLabel: string }

/** Sample photos. Put your own in their place. */
export const photoAnswers: PhotoAnswer[] = [
  {
    question: "How do I get there?",
    photo: samplePhoto("ferry"),
    alt: "A white passenger ferry on calm water",
    answer: "By boat, from the town quay. It takes bikes, dogs and cellos, but no cars. The last one leaves at 18:40.",
    fact: "35 min",
    factLabel: "on the water",
  },
  {
    question: "And then?",
    photo: samplePhoto("beach-path"),
    alt: "A sandy path through dune grass down to the sea",
    answer: "Then you walk. The path is sand, flat until the last bend. We fetch your bags with the cart if you ring from the boat.",
    fact: "1.2 km",
    factLabel: "from the pier",
  },
  {
    question: "Is there power?",
    photo: samplePhoto("lantern"),
    alt: "A lit oil lantern on rocks beside water at dusk",
    answer: "One socket, fed by the panel on the roof. Enough for two phones and a lamp. For the rest there are lanterns, and oil.",
    fact: "300 W",
    factLabel: "on a clear day",
  },
  {
    question: "Can I cook?",
    photo: samplePhoto("kettle"),
    alt: "A dented steel kettle standing on a stove",
    answer: "On gas, with two rings and one very old kettle. Bring food. The shop on the pier opens on Tuesdays and when Colm feels like it.",
    fact: "2 rings",
    factLabel: "and a pan for four",
  },
  {
    question: "What if a storm comes?",
    photo: samplePhoto("storm"),
    alt: "A wave breaking high over a harbour wall and its lighthouse",
    answer: "Then the boat stays in and so do you, for free, with our apologies. It happens about four times a winter. The hut has stood since 1911.",
    fact: "$0",
    factLabel: "for every extra night",
  },
  {
    question: "How dark does it get?",
    photo: samplePhoto("lighthouse-night"),
    alt: "A lighthouse sending its beam over a dark sea at night",
    answer: "Darker than you remember. The nearest street lamp is 14 kilometres away. Every nine seconds the lighthouse checks on you.",
    fact: "9 s",
    factLabel: "between two beams",
  },
]
