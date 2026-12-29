import assert from "node:assert/strict";
import { test } from "node:test";
import { sourcesFor, withNeeds } from "../src/services/pro.ts";
import type { Item } from "../src/services/registry.ts";

const item = (name: string, pro: boolean, needs: string[] = []): Item => ({ name, title: name, description: "", group: "x", kind: "component", pro, needs });
const items = [item("button", false), item("tray", false), item("rating", true, ["button"]), item("reviews", true, ["rating", "tray"]), item("card", false, ["button"])];

test("everything an item is built from comes along once", () => {
  assert.deepEqual(withNeeds(["reviews", "rating"], items).map(({ name }) => name), ["reviews", "rating", "button", "tray"]);
});

test("free items need no key and are plain addresses", async () => {
  const { sources } = await sourcesFor(["card"], items);
  assert.equal(sources.length, 1);
  assert.match(sources[0], /\/r\/card\.json$/);
});

test("a Pro item without a key says how to get one", async () => {
  // A home folder that does not exist, so a key saved on this computer does not count.
  Object.assign(process.env, { AEZTORA_LICENSE: "", AEZTORA_HOME: "no-such-folder" });
  await assert.rejects(sourcesFor(["reviews"], items), /reviews is part of Pro/);
});
