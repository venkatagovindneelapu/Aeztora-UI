import { command, siteUrl } from "../config/settings.ts";
import { UserError } from "../lib/print.ts";

export interface Item {
  name: string;
  title: string;
  description: string;
  group: string;
  kind: "component" | "block";
  /** Needs a licence key. */
  pro: boolean;
  /** Names of the items it is built from. */
  needs: string[];
}

interface RawItem {
  name: string;
  type: string;
  title?: string;
  description?: string;
  categories?: string[];
  registryDependencies?: string[];
  meta?: { pro?: boolean };
}

const LOCAL = /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/;

/** Reads the list of everything in the kit from the website. */
export async function readItems(): Promise<Item[]> {
  const url = `${siteUrl}/r/registry.json`;
  const answer = await fetch(url, { signal: AbortSignal.timeout(20_000) }).catch(() => undefined);
  if (!answer) throw new UserError(`Could not reach ${siteUrl}. ${LOCAL.test(siteUrl) ? "Start the website first with: npm run dev" : "Check your connection and try again."}`);
  if (!answer.ok) throw new UserError(`${url} answered with error ${answer.status}. Try again in a few minutes.`);
  const { items } = (await answer.json()) as { items: RawItem[] };
  return items
    .filter((item) => item.type === "registry:ui" || item.type === "registry:block")
    .map((item) => ({
      name: item.name,
      title: item.title ?? item.name,
      description: item.description ?? "",
      group: item.categories?.[0] ?? "other",
      kind: item.type === "registry:ui" ? "component" : "block",
      pro: item.meta?.pro ?? false,
      needs: (item.registryDependencies ?? []).map((address) => address.slice(address.lastIndexOf("/") + 1).replace(/\.json$/, "")),
    }));
}

/** How many letters have to change to turn one word into the other. */
function distance(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}

/** Real typing mistakes first, then names that contain the word or are part of it. */
function closest(word: string, items: Item[]) {
  const limit = Math.max(1, Math.floor(word.length / 3));
  const typos = items
    .map(({ name }) => ({ name, far: distance(word, name) }))
    .filter(({ far }) => far <= limit)
    .toSorted((a, b) => a.far - b.far)
    .map(({ name }) => name);
  const related = items.map(({ name }) => name).filter((name) => word.length > 2 && (name.includes(word) || word.includes(name)));
  return [...new Set([...typos, ...related])].slice(0, 3);
}

/** Turns what was typed into real names, or says which one is wrong and what was probably meant. */
export function findNames(typed: string[], items: Item[]): string[] {
  const known = new Set(items.map((item) => item.name));
  const names = typed.map((word) => word.toLowerCase());
  const wrong = names.filter((name) => !known.has(name));
  if (wrong.length) {
    const lines = wrong.map((name) => {
      const near = closest(name, items);
      return `There is no "${name}".${near.length ? ` Did you mean ${near.join(" or ")}?` : ""}`;
    });
    throw new UserError([...lines, `See every name with: npx ${command} list`].join("\n"));
  }
  return [...new Set(names)];
}
