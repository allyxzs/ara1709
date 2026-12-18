// main.ts — CLI of ARA 1709 Swimming Stroke Lab.
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analyze, demoSets, formatPace, SwimError } from "./nucleo.ts";
import type { Summary } from "./nucleo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";
export { VERSAO };
const TITLES: Record<string, string> = {
  en: "ARA 1709 — Swimming Stroke Lab (demo, 2026-12-18)",
  pt: "ARA 1709 — Laboratório de Braçada na Natação (demo, 2026-12-18)",
  es: "ARA 1709 — Laboratorio de Brazada en Natación (demo, 2026-12-18)",
};
function show(s: Summary, lang: string): void {
  console.log(TITLES[lang] ?? TITLES.en);
  for (const r of s.reports) {
    console.log(`- ${r.name.padEnd(12)} ${r.distance_m} m  pace ${formatPace(r.pace_s_per_100m)}/100m  SWOLF ${r.swolf.toFixed(1)}  DPS ${r.distance_per_stroke_m.toFixed(2)} m  rate ${r.stroke_rate_spm.toFixed(0)} spm  score ${r.score.toFixed(0)}  drills ${r.drills.join(", ")}`);
  }
  console.log(`best SWOLF ${s.best_swolf_set} · mean pace ${formatPace(s.mean_pace_s_per_100m)}/100m · total ${s.total_distance_m} m · ${s.count} sets`);
}
export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  const langIdx = rest.indexOf("--lang");
  const lang = langIdx >= 0 ? (rest[langIdx + 1] ?? "en") : "en";
  try {
    if (cmd === "--version" || cmd === "version") {
      console.log(`ara1709 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "demo") {
      show(analyze({ sets: demoSets() }), lang);
    } else if (cmd === "analyze" || cmd === "analisar") {
      const file = rest.find((a) => !a.startsWith("--") && a !== lang);
      if (!file) throw new SwimError("usage: ara1709 analyze exemplo/series.json");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new SwimError(`could not read JSON from ${file}: ${(e as Error).message}`); }
      show(analyze(parsed), lang);
    } else if (cmd === "grafico") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, gerarGrafico()); console.log(`wrote ${file}`); }
      else process.stdout.write(gerarGrafico());
    } else if (cmd === "serve") {
      servir(PORTA_PADRAO);
    } else {
      console.error("commands: demo | analyze <file.json> | grafico [out.svg] | serve | --version [--lang en|pt|es]");
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
