/** Photos that make the examples look real. They are samples: put your own addresses in their place. */
export const samplePhoto = (name: string) => `https://www.aeztora.com/photos/${name}.webp`

/** First names of the made-up people. One line shares one portrait. */
const women = [
  "annika devika maya nkechi noor",
  "ana hana hanne kirsten wanjiru",
  "greta josephine noemi sanna sofie",
  "kiri leena lena petra rosa",
  "ada chiara elif marisol sunita",
  "amara beatriz carys imogen meera",
  "freya hanna ingrid moira nell",
  "esra hanneke ines orla tilda",
  "lien mairead mirela priya rhona",
  "adaeze bronagh femke grace ottilie",
  "camille ife imani joke mei",
  "isla laila leila lucinda nadia",
  "bea celeste rhea samira siobhan",
  "astrid ilse kavya odile selma",
  "clara hedda marit soraya uma",
  "asia ida pilar tamar wren",
  "jo lotte maren ruth zofia",
  "lin mila mina sunniva wilma",
  "farah maeve mirjam odalys solveig",
  "nuala oriane paloma vera yuki",
  "aiko mira oda ximena yara",
  "agnes ewa maureen",
  "dorothea esther marguerite",
  "margit marian nadira",
  "henrietta maud oona",
  "bettina morag tove",
  "amina camila marta mika signe",
  "ama amira saoirse sofia",
]
const men = [
  "calum hamid jonas rui",
  "ewan jun noah pavel",
  "callum hollis jonah omar",
  "joon owen stellan tomas",
  "joris kwame tariq teun",
  "anders joaquin mateo teodor",
  "aurelio bram okke tom",
  "colm ravi rhys yusuf",
  "dmitri eero pim sam",
  "leo lewis viktor yannick",
  "perran piotr rafael rafal",
  "arjun finn kai pieter",
  "ben daiki leif quentin",
  "anton hamza niko paul",
  "hugo marcus sami",
  "dev oskar wen",
  "bastien lucas tobias",
  "benedikt chidi teo",
  "dov tomasz tunde",
  "desmond leopold",
  "eamon walter",
  "babajide gustav",
  "farid henrik ivo",
  "idris imre peter",
  "dafydd emeka jude",
  "gael kamil silas",
  "dele hamish rahul",
  "felix hiro mateusz",
  "kenji kofi ruben",
  "leandro mattis reto",
  "callan otis pawel",
  "emil gethin soren",
]

/** A portrait for a made-up person, by first name. Other names get none, so their initials show. */
export function facePhoto(name: string | null | undefined) {
  const first = (name ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .match(/^[a-z]+/)?.[0]
  if (!first) return undefined
  const has = (line: string) => line.split(" ").includes(first)
  const woman = women.findIndex(has)
  if (woman >= 0) return `https://www.aeztora.com/photos/people/woman-${woman + 1}.webp`
  const man = men.findIndex(has)
  return man >= 0 ? `https://www.aeztora.com/photos/people/man-${man + 1}.webp` : undefined
}
