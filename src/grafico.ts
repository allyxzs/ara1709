// grafico.ts — deterministic chart SVG: pool lanes with SWOLF bars.
import { analyze, demoSets } from "./nucleo.ts";
export function gerarGrafico(): string {
  const s = analyze({ sets: demoSets() });
  let lanes = "";
  s.reports.forEach((r, i) => {
    const y = 150 + i * 96;
    const wdt = Math.min(560, r.swolf * 7);
    lanes += `<rect x="60" y="${y}" width="640" height="66" rx="18" fill="rgba(255,255,255,0.06)" stroke="#facc15" stroke-opacity="0.45"/>` +
      `<rect x="60" y="${y}" width="${wdt.toFixed(1)}" height="66" rx="18" fill="#facc15" opacity="${(0.35 + i * 0.18).toFixed(2)}"/>` +
      `<text x="80" y="${y + 42}" fill="#fefce8" font-size="20" font-family="sans-serif">${r.name} · SWOLF ${r.swolf.toFixed(0)}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 500"><rect width="760" height="500" rx="28" fill="#0a1408"/>` +
    `<text x="40" y="58" fill="#fefce8" font-size="30" font-weight="700" font-family="sans-serif">ARA 1709 · Swimming Stroke Lab</text>` +
    `<text x="40" y="92" fill="#fde047" font-size="18" font-family="sans-serif">best SWOLF ${s.best_swolf_set} · ${s.total_distance_m} m total</text>${lanes}</svg>\n`;
}
