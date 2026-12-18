import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, demoSets, formatPace, SwimError } from "../src/nucleo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("demo pace, SWOLF and best set", () => {
  const s = analyze({ sets: demoSets() });
  assert.equal(s.count, 3);
  assert.equal(s.total_distance_m, 700);
  assert.equal(s.best_swolf_set, "Fast 100s");
  assert.equal(s.reports[0].pace_s_per_100m, 100);
  assert.equal(s.reports[0].swolf, 46);
});
test("distance per stroke and rate", () => {
  const s = analyze({ sets: [{ name: "X", distance_m: 100, time_s: 100, strokes_per_length: 20, pool_m: 25 }] });
  assert.equal(s.reports[0].distance_per_stroke_m, 1.3);
  assert.equal(s.reports[0].stroke_rate_spm, 48);
});
test("many strokes suggest catch-up drills", () => {
  const s = analyze({ sets: [{ name: "Y", distance_m: 100, time_s: 130, strokes_per_length: 26, pool_m: 25 }] });
  assert.ok(s.reports[0].drills.includes("catch_up"));
});
test("validation rejects empty and out of range", () => {
  assert.throws(() => analyze({ sets: [] }), SwimError);
  assert.throws(() => analyze({ sets: [{ name: "Z", distance_m: 1, time_s: 100, strokes_per_length: 20, pool_m: 25 }] }), SwimError);
});
test("formatPace", () => {
  assert.equal(formatPace(95), "1:35");
  assert.equal(formatPace(82), "1:22");
});
test("chart deterministic with accent", () => {
  assert.equal(gerarGrafico(), gerarGrafico());
  assert.ok(gerarGrafico().includes("#facc15"));
});
