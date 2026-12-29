export const project = { name: "ferrule", version: "3.2.0", released: "4 March" }

/** `key` is the letter that goes there from anywhere on the page. */
export const links = [
  { path: "docs", name: "Docs", key: "d" },
  { path: "recipes", name: "Recipes", key: "r" },
  { path: "changes", name: "Changes", key: "c" },
  { path: "source", name: "Source", key: "s" },
]

export const managers = [
  { id: "npm", line: "npm i -D ferrule" },
  { id: "pnpm", line: "pnpm add -D ferrule" },
  { id: "bun", line: "bun add -d ferrule" },
]

export const stars = 18432

/** Commits in the last twelve weeks, by the Monday each week starts on. */
export const weeks = [
  { week: "14 Dec", commits: 22 },
  { week: "21 Dec", commits: 6 },
  { week: "28 Dec", commits: 9 },
  { week: "4 Jan", commits: 31 },
  { week: "11 Jan", commits: 38 },
  { week: "18 Jan", commits: 27 },
  { week: "25 Jan", commits: 44 },
  { week: "1 Feb", commits: 35 },
  { week: "8 Feb", commits: 52 },
  { week: "15 Feb", commits: 48 },
  { week: "22 Feb", commits: 71 },
  { week: "1 Mar", commits: 58 },
]
