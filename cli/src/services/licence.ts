import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { siteUrl } from "../config/settings.ts";
import { UserError } from "../lib/print.ts";

/** One file in the home folder, so the key never lands in a project or in git. */
const place = () => path.join(process.env.AEZTORA_HOME || os.homedir(), ".aeztora", "licence");

/** AEZTORA_LICENSE wins, for build servers. Otherwise the key that "login" saved. */
export function readKey() {
  if (process.env.AEZTORA_LICENSE) return process.env.AEZTORA_LICENSE.trim();
  const file = place();
  return fs.existsSync(file) ? fs.readFileSync(file, "utf8").trim() || undefined : undefined;
}

export function saveKey(key: string) {
  const file = place();
  fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
  fs.writeFileSync(file, `${key}\n`, { mode: 0o600 });
  return file;
}

export function forgetKey() {
  const file = place();
  if (!fs.existsSync(file)) return false;
  fs.rmSync(file);
  return true;
}

export const withKey = (key: string) => ({ headers: { Authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(20_000) });

export async function keyIsGood(key: string) {
  const answer = await fetch(`${siteUrl}/api/licence`, withKey(key)).catch(() => undefined);
  if (!answer?.ok) throw new UserError(`Could not check the key, because ${siteUrl} did not answer. Try again in a few minutes.`);
  return ((await answer.json()) as { pro: boolean }).pro;
}
