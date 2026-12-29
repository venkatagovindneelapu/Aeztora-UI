export const managers = ["npm", "pnpm", "bun", "pip"] as const
export type Manager = (typeof managers)[number]

const install: Record<Manager, string> = {
  npm: "npm install quern",
  pnpm: "pnpm add quern",
  bun: "bun add quern",
  pip: "pip install quern",
}

const run: Record<Manager, string> = {
  npm: "npx quern",
  pnpm: "pnpm quern",
  bun: "bunx quern",
  pip: "quern",
}

export function steps(manager: Manager) {
  return [
    { title: "Install it", command: install[manager] },
    { title: "Add two tables to your database", command: `${run[manager]} migrate` },
    { title: "Start a worker", command: `${run[manager]} work receipts` },
  ]
}

export const samples = [
  {
    id: "typescript",
    label: "TypeScript",
    code: `const quern = createQuern(process.env.DATABASE_URL)

const receipts = quern.queue("receipts", {
  retries: 5,
  backoff: "2s",
})

receipts.work(async (job) => {
  await sendReceipt(job.data.orderId)
})

// The order and its job are saved together, or not at all.
await db.transaction(async (tx) => {
  const order = await createOrder(tx, cart)
  await receipts.add(tx, { orderId: order.id })
})`,
  },
  {
    id: "python",
    label: "Python",
    code: `quern = Quern(os.environ["DATABASE_URL"])

receipts = quern.queue(
    "receipts",
    retries=5,
    backoff="2s",
)

@receipts.work
async def send(job):
    await send_receipt(job.data["order_id"])

# The order and its job are saved together, or not at all.
async with db.transaction() as tx:
    order = await create_order(tx, cart)
    await receipts.add(tx, {"order_id": order.id})`,
  },
  {
    id: "sql",
    label: "SQL",
    code: `select quern.create_queue(
  'receipts',
  retries => 5,
  backoff => interval '2 seconds'
);

-- The order and its job are saved together, or not at all.
begin;

insert into orders (customer_id, total)
values (2071, 48.50)
returning id;  -- 4812

select quern.add('receipts', '{"order_id": 4812}');

commit;`,
  },
]

export type Tone = "plain" | "bad" | "good"

export type Entry = {
  /** Milliseconds after the start, for the log and for the replay. */
  at: number
  text: string
  detail: string
  tone: Tone
}

export const log: Entry[] = [
  { at: 0, text: "Added", detail: "receipts, job 4812", tone: "plain" },
  { at: 3, text: "Picked up", detail: "by worker 2 of 4", tone: "plain" },
  { at: 1204, text: "Failed", detail: "mail server took too long", tone: "bad" },
  { at: 1206, text: "Waiting", detail: "try 2 of 5 in 2 s", tone: "plain" },
  { at: 3211, text: "Picked up", detail: "by worker 4 of 4", tone: "plain" },
  { at: 3395, text: "Done", detail: "receipt sent in 184 ms", tone: "good" },
]

export const facts = [
  ["Works with", "Postgres 14 and up, hosted or your own"],
  ["Keeps up with", "18,400 jobs a second on 4 cores"],
  ["Costs", "Nothing. MIT licence, no paid tier"],
]
