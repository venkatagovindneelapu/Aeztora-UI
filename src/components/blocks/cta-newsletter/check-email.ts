const COMMON = [
  "gmail.com",
  "googlemail.com",
  "outlook.com",
  "hotmail.com",
  "yahoo.com",
  "icloud.com",
  "proton.me",
  "protonmail.com",
]

/** How many letters you would have to add, drop, change or swap to get from one word to the other. */
function distance(a: string, b: string) {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [
    i,
    ...Array<number>(b.length).fill(0),
  ])
  for (let j = 1; j <= b.length; j++) rows[0][j] = j
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      rows[i][j] = Math.min(
        rows[i - 1][j] + 1,
        rows[i][j - 1] + 1,
        rows[i - 1][j - 1] + cost
      )
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1)
    }
  return rows[a.length][b.length]
}

export type EmailCheck = {
  /** What is wrong and what to do about it. */
  error?: string
  /** The address we think was meant. The person decides. */
  suggestion?: string
}

export function checkEmail(value: string): EmailCheck {
  const email = value.trim()
  if (!email) return { error: "Type your email address first." }
  if (!email.includes("@"))
    return { error: "This is missing an @. It should look like ana@home.org." }

  const [name, domain = "", ...rest] = email.split("@")
  if (rest.length) return { error: "There is more than one @ in this address." }
  if (!name) return { error: "Add the part before the @." }
  if (!/^[^\s.]+(\.[^\s.]+)+$/.test(domain))
    return { error: "Check the part after the @. It needs a dot, like home.org." }
  if (/\s/.test(name)) return { error: "Take the space out of the address." }

  const lower = domain.toLowerCase()
  const close = COMMON.includes(lower)
    ? undefined
    : COMMON.find((known) => distance(lower, known) <= 2 && lower.length > 5)
  return close ? { suggestion: `${name}@${close}` } : {}
}
