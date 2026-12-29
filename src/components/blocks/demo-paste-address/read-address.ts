export type Kind = "name" | "company" | "street" | "extra" | "postcode" | "city" | "phone" | "mail"

export interface Piece {
  kind: Kind
  value: string
  start: number
  end: number
}

export type Country = "Netherlands" | "United Kingdom" | "United States" | "Germany"

const STREET = /\b(street|st|road|rd|lane|ln|avenue|ave|quay|yard|row|court|drive|square|terrace|hill|way|walk)\b\.?|straat|gracht|kade|laan|plein|weg\b|stra(?:ß|ss)e|str\.|platz|allee/i
const COMPANY = /\b(ltd|llc|inc|gmbh|bv|b\.v\.|studio|workshop|bakery|books|clinic|school|gallery|press|&)(?=\W|$)/i
const EXTRA = /^(?:flat|unit|floor|apt|apartment|suite|building|room|c\/o)\b/i
const GREETING = /^(?:(?:kind |best |warm )?(?:regards|wishes)|thanks|thank you|cheers|hi|hello|dear|love|see you)\b/i
/** Words in front of a value: "Tel:", "Ship to:". */
const LABEL = /^(?:ship to|deliver to|send (?:it )?to|name|address|tel|phone|mobile|mob|t|m|e|email|mail|postcode|zip|city|recipient)\s*[:.]\s*/i

/** `code` says which bracket of the pattern holds the postcode. The other one holds the city. */
const postcodes: { country: Country; find: RegExp; code: 1 | 2 }[] = [
  { country: "Netherlands", find: /\b([1-9]\d{3} ?[A-Z]{2})\b[ ,]+(\p{Lu}[\p{L}'-]+(?: \p{Lu}?[\p{L}'-]+)?)/u, code: 1 },
  { country: "United Kingdom", find: /(\p{Lu}[\p{L}'-]+(?: \p{Lu}?[\p{L}'-]+)?)[\s,]+([A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2})\b/u, code: 2 },
  { country: "United States", find: /(\p{Lu}[\p{L}'-]+(?: \p{Lu}[\p{L}'-]+)?),? ([A-Z]{2} \d{5}(?:-\d{4})?)\b/u, code: 2 },
  { country: "Germany", find: /\b(\d{5}) (\p{Lu}[\p{L}'-]+(?: \p{Lu}[\p{L}'-]+)?)/u, code: 1 },
]

/** Reads a loose piece of text and finds the parts of an address in it. Nothing leaves the page. */
export function readAddress(text: string): { pieces: Piece[]; country?: Country } {
  const pieces: Piece[] = []
  let country: Country | undefined
  const free = (start: number, end: number) => pieces.every((piece) => end <= piece.start || start >= piece.end)
  const add = (kind: Kind, value: string, start: number) => {
    if (value && free(start, start + value.length) && !pieces.some((piece) => piece.kind === kind)) pieces.push({ kind, value, start, end: start + value.length })
  }

  const mail = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/.exec(text)
  if (mail) add("mail", mail[0], mail.index)
  const phone = /\+?\(?\d[\d ()/-]{7,}\d/.exec(text)
  if (phone) add("phone", phone[0], phone.index)

  for (const { country: place, find, code } of postcodes) {
    const hit = find.exec(text)
    if (!hit) continue
    country = place
    const city = code === 1 ? 2 : 1
    add("postcode", hit[code], hit.index + hit[0].indexOf(hit[code]))
    add("city", hit[city], hit.index + hit[0].indexOf(hit[city]))
    break
  }

  // Everything else is judged part by part: what stands between commas, bars and line ends.
  const parts: { text: string; at: number }[] = []
  for (const match of text.matchAll(/[^\n,|•·;?!]+/g)) {
    let part = match[0]
    let at = match.index + part.length - part.trimStart().length
    part = part.trim()
    const label = LABEL.exec(part)
    if (label) {
      at += label[0].length
      part = part.slice(label[0].length)
    }
    if (part) parts.push({ text: part, at })
  }
  for (const part of parts) {
    if (!free(part.at, part.at + part.text.length) || GREETING.test(part.text)) continue
    if (EXTRA.test(part.text)) add("extra", part.text, part.at)
    else if (/\d/.test(part.text) && STREET.test(part.text) && part.text.length < 48) add("street", part.text, part.at)
    else if (COMPANY.test(part.text) && part.text.length < 40) add("company", part.text, part.at)
  }
  for (const part of parts) {
    if (!free(part.at, part.at + part.text.length) || GREETING.test(part.text)) continue
    const name = /^(?:(?:for|it's|to) )?(\p{Lu}[\p{L}'-]+(?: (?:van|de|der|den|von|\p{Lu}\.?|\p{Lu}[\p{L}'-]+)){1,3})$/u.exec(part.text)
    if (name) add("name", name[1], part.at + part.text.indexOf(name[1]))
  }
  return { pieces: pieces.sort((a, b) => a.start - b.start), country }
}

/** People write "flat 3" in a hurry. On a label it starts with a capital letter. */
export const tidy = (value: string) => value.charAt(0).toUpperCase() + value.slice(1)

export const samples = [
  {
    id: "signature",
    name: "Mail signature",
    text: "Hi, the frames can go to the new place from Monday on.\n\nKind regards,\nFemke van der Laan\nHalf Moon Studio | Prinsengracht 418-B\n1016 JC Amsterdam\nT: +31 20 555 0142 | femke@halfmoon.example",
  },
  {
    id: "message",
    name: "Text message",
    text: "hiya, can you send it to my sister? Orla Kinsella, flat 3, 27 Harbour Road, Whitby YO21 3PU. ring her first, 01632 960 418, the bell is broken",
  },
  {
    id: "form",
    name: "Web form",
    text: "Name: Desmond Achebe\nAddress: 1180 Alder Street, Suite 6\nAstoria, OR 97103\nPhone: (503) 555-0177\nEmail: desmond@ridgeline.example",
  },
]
