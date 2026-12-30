// Refreshes src/data/contributions.json from the public GitHub profile before each build.
// GitHub has no public JSON for this, so it reads the calendar page; on any failure the last snapshot stays.
import { writeFileSync } from "node:fs";

try {
  const res = await fetch("https://github.com/users/s7net/contributions", { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();
  const total = Number(html.match(/<h2[^>]*>\s*([\d,]+)\s+contributions/)?.[1].replaceAll(",", ""));
  const days = [...html.matchAll(/data-date="([\d-]+)"[^>]*data-level="([0-4])"/g)]
    .map(([, date, level]) => [date, level])
    .sort(([a], [b]) => a.localeCompare(b));
  if (!total || days.length < 350 || new Date(days[0][0]).getUTCDay() !== 0) throw new Error("unexpected page format");

  const data = { total, from: days[0][0], to: days.at(-1)[0], levels: days.map(([, level]) => level).join("") };
  writeFileSync(new URL("../src/data/contributions.json", import.meta.url), JSON.stringify(data, null, 2) + "\n");
  console.log(`contributions: ${total} up to ${data.to}`);
} catch (error) {
  console.warn(`contributions: kept the last snapshot (${error.message})`);
}
