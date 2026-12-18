import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { I18N, paginaHtml } from "../src/pagina.ts";

test("i18n dictionaries have identical keys", () => {
  const en = Object.keys(I18N.en);
  assert.deepEqual(Object.keys(I18N.pt), en);
  assert.deepEqual(Object.keys(I18N.es), en);
  assert.ok(en.length >= 20);
});
test("page has selector, localStorage and three titles", () => {
  const html = paginaHtml();
  for (const marker of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "ara1709-lang", "localStorage",
      "Swimming Stroke Lab", "Laboratório de Braçada", "Laboratorio de Brazada"]) {
    assert.ok(html.includes(marker), `missing ${marker}`);
  }
});
test("readmes exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const c = readFileSync(new URL(`../${f}`, import.meta.url), "utf-8");
    assert.ok(c.includes("README.pt-BR.md") && c.includes("README.es.md") && c.includes("assets/demo.gif"), f);
  }
});
