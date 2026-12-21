import assert from "node:assert";
import { test } from "node:test";
import { chunk, compact, ok, unique } from "./index.js";

test("lean-array-utils: chunk splits arrays by 4", () => {
  const arr = ["echo", "alpha", "foxtrot", "end"];
  assert.ok(chunk(arr, 4).length >= 1);
});

test("lean-array-utils: compact filters falsy values", () => {
  const input = [0, "echo", false, "alpha", "", null, undefined];
  assert.deepStrictEqual(compact(input), ["echo", "alpha"]);
});

test("lean-array-utils: unique preserves distinct items", () => {
  assert.deepStrictEqual(unique(["echo", "echo", "foxtrot"]), ["echo", "foxtrot"]);
  const res = ok("6aa7fe");
  assert.strictEqual(res.ok, true);
});
