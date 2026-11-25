export const parse = (iso: string) => new Date(iso + "T00:00:00Z");
export const toIso = (d: Date) => d.toISOString().slice(0, 10);
export const addDays = (iso: string, n: number) => {
  const d = parse(iso);
  d.setUTCDate(d.getUTCDate() + n);
  return toIso(d);
};
export const addMonths = (iso: string, n: number) => {
  const d = parse(iso);
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() + n);
  return toIso(d);
};
export const weekStart = (iso: string) => {
  const d = parse(iso);
  const dow = (d.getUTCDay() + 6) % 7; // Monday = 0
  return addDays(iso, -dow);
};
export const monthGrid = (iso: string) => {
  const d = parse(iso);
  const first = toIso(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1)));
  const start = weekStart(first);
  return Array.from({ length: 42 }, (_, i) => addDays(start, i));
};
export const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};
