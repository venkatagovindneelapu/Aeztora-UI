import assert from "node:assert/strict";
import { test } from "node:test";
import { readArgs, valueOf, without } from "../src/lib/args.ts";

test("names and flags can be mixed", () => {
  assert.deepEqual(readArgs(["button", "--yes", "dialog"]), { names: ["button", "dialog"], flags: ["--yes"] });
});

test("the folder after --cwd and --path is not a name", () => {
  assert.deepEqual(readArgs(["-c", "web", "button", "--path", "ui"]), { names: ["button"], flags: ["-c", "web", "--path", "ui"] });
});

test("--diff takes a file, but not the name of an item", () => {
  assert.deepEqual(readArgs(["--diff", "button"]).names, ["button"]);
  assert.deepEqual(readArgs(["button", "--diff", "button.tsx"]), { names: ["button"], flags: ["--diff", "button.tsx"] });
});

test("a value can follow a space or an equals sign", () => {
  assert.equal(valueOf(["--cwd", "web"], "-c", "--cwd"), "web");
  assert.equal(valueOf(["--cwd=web"], "-c", "--cwd"), "web");
  assert.equal(valueOf(["--yes"], "-c", "--cwd"), undefined);
});

test("an option can be taken out, with its value and nothing more", () => {
  assert.deepEqual(without(["-a", "--yes", "-c", "web", "--path", "ui"], "-a", "-c", "--cwd"), ["--yes", "--path", "ui"]);
  assert.deepEqual(without(["--cwd=web", "--yes"], "-c", "--cwd"), ["--yes"]);
});
