import { command } from "../config/settings.ts";
import type { Args } from "../lib/args.ts";
import { bold, dim, print, UserError, wrap } from "../lib/print.ts";
import { readItems, type Item } from "../services/registry.ts";

function printGroups(title: string, items: Item[]) {
  print(`\n${bold(title)} ${dim(String(items.length))}`);
  const groups = [...new Set(items.map((item) => item.group))].toSorted();
  for (const group of groups) {
    const names = items.filter((item) => item.group === group).map((item) => (item.pro ? `${item.name}*` : item.name));
    print(`\n  ${dim(group)}\n${wrap(names, "    ")}`);
  }
}

/** Every name by group, or with a word: what matches it and what each one is for. */
export async function list({ names: words }: Args) {
  const items = await readItems();
  if (!words.length) {
    printGroups("Components", items.filter((item) => item.kind === "component"));
    printGroups("Blocks", items.filter((item) => item.kind === "block"));
    print(`\n${dim("* is part of Pro and needs a licence key.")}`);
    print(`Add one with: npx ${command} add button`);
    return 0;
  }
  const search = words.join(" ").toLowerCase();
  const found = items.filter((item) => `${item.name} ${item.title} ${item.description} ${item.group} ${item.kind}s ${item.pro ? "pro" : "free"}`.toLowerCase().includes(search));
  if (!found.length) throw new UserError(`Nothing matches "${search}". See every name with: npx ${command} list`);
  const width = Math.max(...found.map((item) => item.name.length));
  for (const item of found) print(`  ${item.name.padEnd(width)}  ${item.pro ? "Pro " : "Free"}  ${dim(item.description)}`);
  return 0;
}
