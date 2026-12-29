import assert from "node:assert/strict";
import { test } from "node:test";
import { findNames, type Item } from "../src/services/registry.ts";

const items = ["button", "button-group", "calendar", "dialog", "features-tabs", "tabs"].map((name): Item => ({ name, title: name, description: "", group: "forms", kind: "component", pro: false, needs: [] }));

test("capital letters and repeats are fine", () => {
  assert.deepEqual(findNames(["Button", "dialog", "button"], items), ["button", "dialog"]);
});

test("a typing mistake gets the closest name first", () => {
  assert.throws(() => findNames(["calender"], items), /There is no "calender"\. Did you mean calendar\?/);
  assert.throws(() => findNames(["featurs-tabs"], items), /Did you mean features-tabs/);
});

test("a word like nothing in the kit gets no guess", () => {
  assert.throws(() => findNames(["zzzzz"], items), (error: Error) => !error.message.includes("Did you mean"));
});
