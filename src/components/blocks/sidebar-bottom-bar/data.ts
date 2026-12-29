export type Bed = { id: string; name: string; grows: string; owner: string; dry: number; ripe?: string; wide?: boolean }

/** `dry` is days since water. Three or more and the plants start to hang. */
export const firstBeds: Bed[] = [
  { id: "b1", name: "Bed 1", grows: "Tomatoes", owner: "Mina", dry: 3, ripe: "2 kg", wide: true },
  { id: "b2", name: "Bed 2", grows: "Beans", owner: "Tariq", dry: 1 },
  { id: "b3", name: "Bed 3", grows: "Rhubarb", owner: "Ruth", dry: 0, ripe: "6 stalks" },
  { id: "b4", name: "Bed 4", grows: "Lettuce", owner: "Tariq", dry: 2, ripe: "4 heads" },
  { id: "b5", name: "Bed 5", grows: "Strawberries", owner: "Everyone", dry: 4, ripe: "A bowl", wide: true },
  { id: "b6", name: "Bed 6", grows: "Leeks", owner: "Gustav", dry: 1 },
  { id: "b7", name: "Bed 7", grows: "Herbs", owner: "Everyone", dry: 2 },
  { id: "b8", name: "Bed 8", grows: "Sunflowers", owner: "Ruth", dry: 0, wide: true },
  { id: "b9", name: "Bed 9", grows: "Potatoes", owner: "Gustav", dry: 1 },
]

export type Job = { id: number; what: string; who: string; done?: boolean }
export const firstJobs: Job[] = [
  { id: 1, what: "Fix the gate, it scrapes", who: "Gustav" },
  { id: 2, what: "Turn the compost", who: "Mina" },
  { id: 3, what: "Net over the strawberries before the birds know", who: "Ruth" },
  { id: 4, what: "Bring back the big watering can", who: "Tariq", done: true },
]

export const people = [
  { name: "Mina Sorrel", since: "Since 2019", says: "Has the key to the shed" },
  { name: "Tariq Haddon", since: "Since 2023", says: "Gives away beans" },
  { name: "Ruth Alder", since: "Since 2011", says: "Knows every weed by name" },
  { name: "Gustav Lind", since: "Since May", says: "Repairs things" },
]
