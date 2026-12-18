// nucleo.ts — swim set analysis: pace, SWOLF, distance per stroke, drills.
export interface SwimSet { name: string; distance_m: number; time_s: number; strokes_per_length: number; pool_m: number; }
export interface SetReport {
  name: string; distance_m: number; lengths: number; pace_s_per_100m: number;
  swolf: number; distance_per_stroke_m: number; stroke_rate_spm: number;
  score: number; drills: string[];
}
export interface Summary {
  count: number; total_distance_m: number; best_swolf_set: string;
  mean_pace_s_per_100m: number; reports: SetReport[];
}
export class SwimError extends Error {}
export function demoSets(): SwimSet[] {
  return [
    { name: "Warm-up", distance_m: 400, time_s: 400, strokes_per_length: 21, pool_m: 25 },
    { name: "Technique", distance_m: 200, time_s: 210, strokes_per_length: 18, pool_m: 25 },
    { name: "Fast 100s", distance_m: 100, time_s: 82, strokes_per_length: 20, pool_m: 25 },
  ];
}
const round1 = (v: number): number => Math.round(v * 10) / 10;
function drillsFor(swolf: number, strokes: number, pace: number): string[] {
  const d: string[] = [];
  if (strokes >= 22) d.push("catch_up", "fingertip_drag");
  else if (strokes >= 19) d.push("fingertip_drag");
  if (swolf >= 70) d.push("pull_buoy");
  if (pace >= 115) d.push("kick_board");
  if (d.length === 0) d.push("build_pace", "keep_rhythm");
  return d.slice(0, 3);
}
export function analyze(input: unknown): Summary {
  const sets: unknown = Array.isArray(input) ? input : (input as { sets?: unknown })?.sets;
  if (!Array.isArray(sets) || sets.length === 0) throw new SwimError("expected {\"sets\":[...]} with at least one set");
  const reports: SetReport[] = sets.map((raw) => {
    const s = raw as SwimSet;
    if (!s || typeof s.name !== "string" || s.name === "" ||
        !(s.distance_m >= 25 && s.distance_m <= 20000) || !(s.time_s >= 10 && s.time_s <= 20000) ||
        !(s.strokes_per_length >= 5 && s.strokes_per_length <= 60) || !(s.pool_m >= 10 && s.pool_m <= 100)) {
      throw new SwimError(`set ${JSON.stringify((s as SwimSet)?.name)} out of range`);
    }
    const lengths = s.distance_m / s.pool_m;
    const pace = (s.time_s / s.distance_m) * 100;
    const swolf = s.time_s / lengths + s.strokes_per_length;
    const dps = s.pool_m / s.strokes_per_length;
    const rate = s.strokes_per_length / ((s.time_s / lengths) / 60);
    const score = Math.max(0, Math.min(100, round1(130 - swolf)));
    return { name: s.name, distance_m: s.distance_m, lengths: round1(lengths),
      pace_s_per_100m: round1(pace), swolf: round1(swolf), distance_per_stroke_m: round1(dps),
      stroke_rate_spm: round1(rate), score, drills: drillsFor(swolf, s.strokes_per_length, pace) };
  });
  const best = [...reports].sort((a, b) => a.swolf - b.swolf)[0];
  const total = reports.reduce((a, r) => a + r.distance_m, 0);
  const meanPace = reports.reduce((a, r) => a + r.pace_s_per_100m * r.distance_m, 0) / total;
  return { count: reports.length, total_distance_m: total, best_swolf_set: best.name,
    mean_pace_s_per_100m: round1(meanPace), reports };
}
export function formatPace(secondsPer100: number): string {
  const m = Math.floor(secondsPer100 / 60);
  const s = Math.round(secondsPer100 % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}
