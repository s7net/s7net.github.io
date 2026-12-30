import data from "@/data/contributions.json";

const colors = ["#1f1f1f", "#0e4429", "#006d32", "#26a641", "#39d353"];
const weeks = Math.ceil(data.levels.length / 7);

const date = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

const Activity = () => (
  <section id="activity" className="p-4 sm:p-5">
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
      <h2 className="text-base font-medium">{data.total.toLocaleString("en-US")} contributions in the last year</h2>
      <a href="https://github.com/s7net" className="text-link text-sm">See them on GitHub</a>
    </div>
    <svg
      viewBox={`0 0 ${weeks * 12 - 2} 82`}
      role="img"
      aria-label={`GitHub contribution calendar, ${date(data.from)} to ${date(data.to)}`}
      className="mt-4 w-full"
    >
      {[...data.levels].map((level, i) => (
        <rect key={i} x={Math.floor(i / 7) * 12} y={(i % 7) * 12} width="10" height="10" rx="2"
          fill={colors[Number(level)]}
          className={level === "0" ? undefined : "anim lit"}
          style={level === "0" ? undefined : { animationDelay: `${Math.floor(i / 7) * 28 + (i % 7) * 20}ms` }}
        />
      ))}
    </svg>
    <p className="mt-3 text-sm text-muted-foreground">
      {date(data.from)} to {date(data.to)}
    </p>
  </section>
);

export default Activity;
