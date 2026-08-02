const test = require("node:test");
const assert = require("node:assert/strict");
const { MarkovMachine } = require("./markov");

test("makeChains records every possible successor", () => {
  const machine = new MarkovMachine("the cat in the hat");

  assert.deepEqual(machine.chains.get("the"), ["cat", "hat"]);
  assert.deepEqual(machine.chains.get("cat"), ["in"]);
  assert.deepEqual(machine.chains.get("in"), ["the"]);
  assert.deepEqual(machine.chains.get("hat"), [null]);
});

test("makeText stops at the end of a chain", () => {
  const originalRandom = Math.random;
  Math.random = () => 0;
  try {
    assert.equal(new MarkovMachine("one two").makeText(10), "one two");
  } finally {
    Math.random = originalRandom;
  }
});

test("makeText respects its maximum word count", () => {
  const originalRandom = Math.random;
  Math.random = () => 0;
  try {
    assert.equal(new MarkovMachine("a a a").makeText(2), "a a");
  } finally {
    Math.random = originalRandom;
  }
});

test("an empty input produces no text", () => {
  assert.equal(new MarkovMachine("").makeText(), "");
});
