export type Sentence = { text: string; from: number; to: number; words: number }
export type Echo = { word: string; count: number }

const wordsIn = (text: string) => text.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) ?? []

/** Words nobody minds hearing twice. */
const quiet = new Set("a an and are as at be been but by for from had has have he her his i in is it its me my no not of on or our she so that the their them then there they this to too was we were what when which who will with would you your".split(" "))

/** Everything the margin knows about the page, worked out from the text alone. */
export function measure(text: string) {
  const words = wordsIn(text)
  const sentences: Sentence[] = [...text.matchAll(/[^.!?\n]+(?:[.!?]+["”’]?|(?=\n)|$)/g)]
    .map((match) => {
      const lead = match[0].length - match[0].trimStart().length
      return { text: match[0].trim(), from: match.index + lead, to: match.index + match[0].trimEnd().length, words: wordsIn(match[0]).length }
    })
    .filter((sentence) => sentence.words > 0)

  const counts = new Map<string, number>()
  for (const word of words) {
    const plain = word.toLowerCase()
    if (plain.length > 3 && !quiet.has(plain)) counts.set(plain, (counts.get(plain) ?? 0) + 1)
  }
  const echoes: Echo[] = [...counts]
    .filter(([, count]) => count > 1)
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count || a.word.localeCompare(b.word))
    .slice(0, 6)

  return { words: words.length, sentences, echoes }
}

/** Splits the page into plain parts and marked ones, so the marks can be drawn behind the text. */
export function mark(text: string, word: string | null, sentence: Sentence | undefined) {
  const cuts = new Set([0, text.length])
  const hits: [number, number][] = word ? [...text.matchAll(new RegExp(`(?<![\\p{L}])${word}(?![\\p{L}])`, "giu"))].map((match) => [match.index, match.index + word.length]) : []
  for (const [from, to] of hits) cuts.add(from).add(to)
  if (sentence) cuts.add(sentence.from).add(sentence.to)
  const at = [...cuts].sort((a, b) => a - b)
  return at.slice(1).map((to, i) => ({
    text: text.slice(at[i], to),
    from: at[i],
    echo: hits.some(([from]) => from === at[i]),
    live: sentence !== undefined && at[i] >= sentence.from && to <= sentence.to,
  }))
}

export const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.round(seconds) % 60).padStart(2, "0")}`

export const draft = `The bakery opened at four, and by five the windows had gone white. Nobody in the street ever saw her arrive. They saw the light, and then the bread, and they drew their own conclusions.

Ilse did not mind. She had been a surgeon for thirty years, in a hospital with eleven floors and no windows that opened, and she had come to believe that the two jobs were the same job. You wash your hands. You wait. You put a warm thing into the hands of a frightened person.

Then the letter came. It was short. It had her old name on it, and under the name, in pencil, somebody had drawn a loaf of bread.`
