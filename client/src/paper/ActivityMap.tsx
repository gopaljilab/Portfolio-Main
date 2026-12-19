import { useState } from "react";
import calendar from "../data/githubActivity.json";

const days = new Map(
  calendar.days.map(([date, count]) => [String(date), Number(count)]),
);
const end = Date.parse(calendar.end);
const activity = Array.from({ length: 364 }, (_, i) => {
  const date = new Date(end - (363 - i) * 86400000).toISOString().slice(0, 10);
  return { date, count: days.get(date) || 0 };
});

export function ActivityMap() {
  const [selected, change] = useState(activity.length - 1);
  const { date, count } = activity[selected];
  return (
    <div className="year-map">
      <div className="map-caption">
        <strong>GitHub · 52 weeks ending 24 Nov 2026</strong>
        <a className="social" href="https://codolio.com/profile/gopaljilab">
          Codolio profile ↗
        </a>
      </div>
      <div className="heatmap" aria-hidden="true">
        {activity.map(({ date, count }, i) => (
          <span
            key={date}
            onPointerEnter={() => change(i)}
            onPointerDown={() => change(i)}
            style={{ opacity: count ? Math.min(1, 0.32 + count / 22) : 0.09 }}
          />
        ))}
      </div>
      <div className="map-caption">
        <output>
          {date} · {count} contribution{count === 1 ? "" : "s"}
        </output>
        <input
          type="range"
          aria-label="Explore GitHub activity by date"
          min={0}
          max={activity.length - 1}
          value={selected}
          aria-valuetext={date + ", " + count + " contributions"}
          onChange={(e) => change(e.target.valueAsNumber)}
        />
      </div>
    </div>
  );
}
