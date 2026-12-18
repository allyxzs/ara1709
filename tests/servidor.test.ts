import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";

test("health, demo, analyze and page", async () => {
  const server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address() as { port: number };
  const base = `http://127.0.0.1:${addr.port}`;
  try {
    const health = await (await fetch(`${base}/api/health`)).json() as { ok: boolean; porta: number };
    assert.equal(health.ok, true);
    assert.equal(health.porta, 17090);
    const demo = await (await fetch(`${base}/api/demo`)).json() as { count: number };
    assert.equal(demo.count, 3);
    const ok = await fetch(`${base}/api/analyze`, { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ sets: [{ name: "X", distance_m: 100, time_s: 90, strokes_per_length: 19, pool_m: 25 }] }) });
    assert.equal(ok.status, 200);
    const bad = await fetch(`${base}/api/analyze`, { method: "POST", body: JSON.stringify({ sets: [] }) });
    assert.equal(bad.status, 400);
    const page = await (await fetch(`${base}/`)).text();
    assert.ok(page.includes("ARA 1709"));
  } finally {
    server.close();
  }
});
