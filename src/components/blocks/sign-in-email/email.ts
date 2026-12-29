export function emailProblem(email: string) {
  if (!email.trim()) return "Enter your email address."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()))
    return "That address isn't complete. It should look like name@example.com."
}

const slips: Record<string, string> = {
  "gmial.com": "gmail.com",
  "gmai.com": "gmail.com",
  "gamil.com": "gmail.com",
  "gmail.con": "gmail.com",
  "hotmial.com": "hotmail.com",
  "hotmail.con": "hotmail.com",
  "outlok.com": "outlook.com",
  "outlook.con": "outlook.com",
  "yaho.com": "yahoo.com",
  "iclod.com": "icloud.com",
}

/** Finds common typing slips, such as gmial.com. A link sent there never arrives. */
export function suggestEmail(email: string) {
  const [name, domain = ""] = email.trim().split("@")
  const better = slips[domain.toLowerCase()]
  return better ? `${name}@${better}` : undefined
}

const inboxes: Record<string, { name: string; href: string }> = {
  "gmail.com": { name: "Gmail", href: "https://mail.google.com/" },
  "outlook.com": { name: "Outlook", href: "https://outlook.live.com/mail/" },
  "hotmail.com": { name: "Outlook", href: "https://outlook.live.com/mail/" },
  "yahoo.com": { name: "Yahoo Mail", href: "https://mail.yahoo.com/" },
  "icloud.com": { name: "iCloud Mail", href: "https://www.icloud.com/mail" },
  "proton.me": { name: "Proton Mail", href: "https://mail.proton.me/" },
}

/** The web inbox for an address, when it is one of the big ones. */
export function inboxFor(email: string) {
  return inboxes[email.split("@")[1]?.toLowerCase()]
}

/** Stands in for your own request. Nothing is sent. */
export async function sendLink(email: string) {
  await new Promise((resolve) => setTimeout(resolve, 1000))
  return { email: email.trim() }
}
