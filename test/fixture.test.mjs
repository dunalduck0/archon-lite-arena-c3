import assert from "node:assert/strict";
import { test } from "node:test";
import { greeting } from "../fixture.mjs";
test("dependency-free C3 fixture", () => assert.equal(greeting(), "Hello C3"));
