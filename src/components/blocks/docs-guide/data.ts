export const guides = [
  { title: "Start", items: ["Connect your first bill", "Invite your team", "Words we use"] },
  { title: "Find", items: ["Read the cost map", "Rules by name", "Ask in a sentence", "Work with exports"] },
  { title: "Fix", items: ["Close a gate", "Schedules for machines", "Approvals", "Undo a change"] },
  { title: "Reference", items: ["The API", "Command line", "Limits", "What we store"] },
]
export const OPEN = "Connect your first bill"

export const sections = [
  { id: "before", title: "Before you start" },
  { id: "key", title: "Make a key that can only read" },
  { id: "send", title: "Send the first bill" },
  { id: "check", title: "Check what came in" },
  { id: "wrong", title: "When something is wrong" },
]

export const languages = [
  { id: "curl", name: "Terminal" },
  { id: "ts", name: "TypeScript" },
  { id: "py", name: "Python" },
] as const
export type Language = (typeof languages)[number]["id"]

/** The samples use the account name the reader typed. */
export const sendCode: Record<Language, (account: string) => string> = {
  curl: (account) => `curl -X POST https://api.penstock.example/v1/bills \\
  -H "Authorization: Bearer $PENSTOCK_KEY" \\
  -d account="${account}" \\
  -d months=12`,
  ts: (account) => `import { Penstock } from "@penstock/client"

const penstock = new Penstock(process.env.PENSTOCK_KEY)

const bill = await penstock.bills.connect({
  account: "${account}",
  months: 12,
})`,
  py: (account) => `import os
from penstock import Penstock

penstock = Penstock(os.environ["PENSTOCK_KEY"])

bill = penstock.bills.connect(
    account="${account}",
    months=12,
)`,
}

export const checkCode: Record<Language, (account: string) => string> = {
  curl: (account) => `curl https://api.penstock.example/v1/bills/${account} \\
  -H "Authorization: Bearer $PENSTOCK_KEY"`,
  ts: (account) => `const { status, lines, found } =
  await penstock.bills.get("${account}")

console.log(status, lines, found.length)
// ready 40218 5`,
  py: (account) => `bill = penstock.bills.get("${account}")

print(bill.status, bill.lines, len(bill.found))
# ready 40218 5`,
}

export const problems = [
  { code: "key_can_write", text: "The key may change things. We refuse those. Make one with the role viewer." },
  { code: "no_lines", text: "The account is new, or the export is off. The first lines arrive after a day." },
  { code: "unknown_currency", text: "Tell us with currency=NOK. We convert with the rate of the day." },
]
