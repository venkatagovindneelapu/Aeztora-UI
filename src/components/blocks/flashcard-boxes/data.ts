import { samplePhoto } from "@/lib/sample-photos"

/** Sample words and photos. Put your own in their place. */
export type Word = { id: string; word: string; meaning: string; say: string; sentence: string; english: string; photo: string; alt: string }

const word = (id: string, danish: string, meaning: string, say: string, sentence: string, english: string, photo: string, alt: string): Word => ({ id, word: danish, meaning, say, sentence, english, photo: samplePhoto(photo), alt })

export const words: Word[] = [
  word("tower", "et fyrtårn", "a lighthouse", "fewr-torn", "Fyrtårnet blinker hele natten.", "The lighthouse blinks all night.", "lighthouse", "White lighthouse on a rocky headland under grey clouds"),
  word("harbour", "en havn", "a harbour", "hown", "Vi mødes ved havnen klokken otte.", "We meet at the harbour at eight.", "harbour", "Old sailing ships along a quay with trees"),
  word("bread", "et brød", "a loaf of bread", "bruhth", "Brødet er lige kommet ud af ovnen.", "The bread has just come out of the oven.", "bread", "Half a loaf of dark crusted bread on paper"),
  word("wave", "en bølge", "a wave", "bul-yeh", "Bølgen var højere end båden.", "The wave was higher than the boat.", "wave", "Turquoise wave curling over"),
  word("moon", "en måne", "a moon", "moh-neh", "Månen er fuld i aften.", "The moon is full tonight.", "moon", "Full moon in a black sky"),
  word("knife", "en kniv", "a knife", "kneew", "Pas på, kniven er skarp.", "Careful, the knife is sharp.", "knife", "Steel kitchen knife on a black table"),
  word("tent", "et telt", "a tent", "telt", "Teltet står bag klitten.", "The tent is behind the dune.", "tent", "Green and white tent between rocks and pines"),
  word("lemon", "en citron", "a lemon", "see-trohn", "Må jeg få en citron til fisken?", "May I have a lemon for the fish?", "still-1", "Cut lemons with leaves in the sun"),
  word("street", "en gade", "a street", "gay-theh", "Gaden er smal og meget gammel.", "The street is narrow and very old.", "street", "Cobbled lane between brick houses with plants"),
  word("kettle", "en kedel", "a kettle", "keh-thel", "Sæt kedlen over, så laver jeg te.", "Put the kettle on and I will make tea.", "kettle", "Steel kettle with a black handle"),
  word("ferry", "en færge", "a ferry", "fair-weh", "Færgen sejler om ti minutter.", "The ferry leaves in ten minutes.", "ferry", "White passenger ferry with people on deck"),
  word("path", "en sti", "a path", "stee", "Stien går helt ned til vandet.", "The path goes all the way down to the water.", "beach-path", "Sandy path through dune grass to the sea"),
]

/** Words that rest today. They only fill the boxes. */
export const resting = [
  { id: "r1", word: "en dør", box: 2 },
  { id: "r2", word: "et hus", box: 4 },
  { id: "r3", word: "en bil", box: 3 },
  { id: "r4", word: "en sø", box: 3 },
  { id: "r5", word: "et bord", box: 4 },
  { id: "r6", word: "en stol", box: 4 },
  { id: "r7", word: "en ske", box: 2 },
  { id: "r8", word: "et æble", box: 1 },
]

/** The box every word of today came from. */
export const startBox: Record<string, number> = { tower: 0, harbour: 1, bread: 2, wave: 0, moon: 1, knife: 0, tent: 0, lemon: 2, street: 1, kettle: 0, ferry: 1, path: 0 }

export const boxes = ["Every day", "2 days", "4 days", "A week", "2 weeks"]
