import { createInterface } from "node:readline/promises";
import { command, siteUrl } from "../config/settings.ts";
import type { Args } from "../lib/args.ts";
import { print, UserError } from "../lib/print.ts";
import { forgetKey, keyIsGood, saveKey } from "../services/licence.ts";

async function ask() {
  if (!process.stdin.isTTY) throw new UserError(`Give the key with the command: npx ${command} login <key>`);
  const reader = createInterface({ input: process.stdin, output: process.stdout });
  try {
    return await reader.question("Your licence key: ");
  } finally {
    reader.close();
  }
}

/** Checks a Pro key with the website and remembers it on this computer. */
export async function login({ names }: Args) {
  const key = (names[0] ?? (await ask())).trim().toUpperCase();
  if (!key) throw new UserError(`No key given. Get one at ${siteUrl}/#pricing`);
  if (!(await keyIsGood(key))) throw new UserError(`This key is not right. Copy it again from your receipt, with every letter.\nNo key yet? See ${siteUrl}/#pricing`);
  print(`Pro is open on this computer. The key is saved in ${saveKey(key)}`);
  print(`Add anything with: npx ${command} add <name>`);
  return 0;
}

/** Removes the saved key from this computer. */
export function logout() {
  print(forgetKey() ? "The key is removed from this computer." : "There was no key on this computer.");
  return 0;
}
