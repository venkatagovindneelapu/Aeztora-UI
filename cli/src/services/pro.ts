import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { command, itemUrl, siteUrl } from "../config/settings.ts";
import { UserError } from "../lib/print.ts";
import { readKey, withKey } from "./licence.ts";
import type { Item } from "./registry.ts";

/** The items asked for and everything they are built from, each once. */
export function withNeeds(names: string[], items: Item[]) {
  const known = new Map(items.map((item) => [item.name, item]));
  const found = new Map<string, Item>();
  const visit = (name: string) => {
    const item = known.get(name);
    if (!item || found.has(name)) return;
    found.set(name, item);
    item.needs.forEach(visit);
  };
  names.forEach(visit);
  return [...found.values()];
}

/**
 * What to give to shadcn for these names. Free items are plain addresses. Pro items are fetched here with the licence key and
 * handed over as files, so the key is never part of an address and never written into the project. The files are named from
 * their own folder ("from"), because shadcn takes a full Windows path such as C:\... for a web address.
 */
export async function sourcesFor(names: string[], items: Item[]) {
  const pro = withNeeds(names, items).filter((item) => item.pro);
  const free = names.filter((name) => !pro.some((item) => item.name === name));
  if (!pro.length) return { sources: free.map(itemUrl), clean: () => {} };

  const wanted = names.filter((name) => pro.some((item) => item.name === name));
  const key = readKey();
  if (!key) {
    throw new UserError(
      `${wanted.join(", ")} ${wanted.length === 1 ? "is" : "are"} part of Pro and ${wanted.length === 1 ? "needs" : "need"} a licence key.\nHave a key? Run: npx ${command} login\nGet one at ${siteUrl}/#pricing\nSee what is free with: npx ${command} list free`,
    );
  }

  const folder = fs.mkdtempSync(path.join(os.tmpdir(), "aeztora-"));
  const clean = () => fs.rmSync(folder, { recursive: true, force: true });
  const locked = new Set(pro.map((item) => itemUrl(item.name)));
  try {
    const files = await Promise.all(
      pro.map(async ({ name }) => {
        const answer = await fetch(itemUrl(name), withKey(key)).catch(() => undefined);
        if (answer?.status === 401) throw new UserError(`The saved licence key does not work any more. Run: npx ${command} login`);
        if (!answer?.ok) throw new UserError(`Could not download ${name} from ${siteUrl}. Try again in a few minutes.`);
        const item = (await answer.json()) as { registryDependencies?: string[] };
        // The Pro parts are all handed over side by side, so none of them may be fetched again without the key.
        item.registryDependencies = item.registryDependencies?.filter((address) => !locked.has(address));
        fs.writeFileSync(path.join(folder, `${name}.json`), JSON.stringify(item));
        return `./${name}.json`;
      }),
    );
    return { sources: [...free.map(itemUrl), ...files], from: folder, clean };
  } catch (error) {
    clean();
    throw error;
  }
}
