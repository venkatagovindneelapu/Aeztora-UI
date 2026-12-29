import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test, type TestContext } from "node:test";
import { checkProject } from "../src/services/project.ts";

/** A folder with these files, gone again after the test. */
function folderWith(t: TestContext, files: Record<string, unknown>) {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), "aeztora-"));
  t.after(() => fs.rmSync(folder, { recursive: true, force: true }));
  for (const [name, content] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(folder, name)), { recursive: true });
    fs.writeFileSync(path.join(folder, name), typeof content === "string" ? content : JSON.stringify(content));
  }
  return folder;
}
const app = { dependencies: { react: "^19" } };

test("a React app is fine", (t) => {
  checkProject(folderWith(t, { "package.json": app }));
  checkProject(folderWith(t, { "package.json": { devDependencies: { react: "^19" } } }));
});

test("a project that is already set up is never stopped", (t) => {
  checkProject(folderWith(t, { "package.json": {}, "components.json": {} }));
});

test("a folder without an app says how to start one", (t) => {
  assert.throws(() => checkProject(folderWith(t, {})), /no package\.json[\s\S]*create-next-app/);
  assert.throws(() => checkProject(folderWith(t, { "package.json": { name: "tools" } })), /not a React app[\s\S]*create-next-app/);
});

test("one folder too high names the folder with the app", (t) => {
  assert.throws(() => checkProject(folderWith(t, { "package.json": {}, "web/package.json": app })), /cd "web"/);
  assert.throws(() => checkProject(folderWith(t, { "web/package.json": app })), /cd "web"/);
});

test("a package.json that cannot be read is left to shadcn", (t) => {
  checkProject(folderWith(t, { "package.json": "{ broken" }));
});
