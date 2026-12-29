import fs from "node:fs";

/** Runs before "npm publish". A published tool that points at localhost would work for nobody. */
const { homepage } = JSON.parse(fs.readFileSync(new URL("../package.json", import.meta.url), "utf8"));
if (!homepage.startsWith("https://")) {
  console.error(`cli/package.json says the website is ${homepage}.\nPut the public https address in "homepage" first. That is where the tool downloads from.`);
  process.exit(1);
}
const answer = await fetch(`${homepage.replace(/\/$/, "")}/r/registry.json`).catch(() => undefined);
if (!answer?.ok) {
  console.error(`${homepage}/r/registry.json does not answer. Put the website online first.`);
  process.exit(1);
}
// The list itself is not needed. Left unread, it would keep this script waiting.
await answer.body?.cancel();
