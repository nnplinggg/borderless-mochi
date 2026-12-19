import { test } from "node:test";
import assert from "node:assert/strict";
import {
  initial,
  readiness,
  orderError,
  inventory,
  money,
} from "../src/model.ts";

test("approval and purchase constraints follow the active collection", () => {
  const c = initial();
  assert.match(orderError(c, 30, 800), /feasible/);
  c.approved = true;
  assert.equal(orderError(c, 30, 800), "");
  for (const [q, p] of [
    [1, 800],
    [999, 800],
    [30, 901],
    [30, 0],
    [30.2, 800],
    [NaN, 100],
  ])
    assert.ok(orderError(c, q, p));
  c.variants[1].feasible = false;
  assert.ok(orderError(c, 30, 800));
  assert.equal(money(30 * 800), "¥24,000");
});
test("only delivered orders contribute to stock", () => {
  const c = initial();
  const order = {
    quantity: 30,
    price: 800,
    variant: 1,
    version: 1,
    status: "Confirmed",
  };
  c.orders.push(order);
  assert.equal(inventory(c).delivered, 0);
  order.status = "Delivered";
  c.sold = 26;
  assert.deepEqual(inventory(c), {
    delivered: 30,
    sold: 26,
    remaining: 4,
    rate: 87,
  });
  c.orders.push({ ...order, quantity: 25 });
  assert.equal(inventory(c).remaining, 29);
});
test("progress is derived, variant specific and excludes inapplicable checks", () => {
  const c = initial(),
    before = readiness(c);
  c.checks[c.variants[1].check] = "Trial brief";
  c.checks["Import paperwork"] = "Example";
  assert.equal(readiness(c).done, before.done + 1);
  c.selected = 2;
  assert.equal(readiness(c).done, before.done);
  c.licensing[2].status = "Submitted";
  assert.equal(readiness(c).total, before.total + 2);
  c.licensing[2].status = "Demo approved";
  assert.equal(readiness(c).done, before.done + 2);
  assert.ok(readiness(c).pending.some((r) => r.label === "Import paperwork"));
});
test("sample descriptions leave unsupported data unconfirmed", async () => {
  const { factsFromDescription, sample, bengali } = await import(
    "../src/model.ts"
  );
  for (const text of [sample().description, bengali]) {
    const facts = factsFromDescription(text);
    assert.ok(facts.ingredients);
    assert.equal(facts.capacity, undefined);
    assert.equal(facts.origin, undefined);
  }
  assert.deepEqual(factsFromDescription("Unrecognized description"), {});
});
