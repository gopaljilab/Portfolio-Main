import { useState, useRef, useLayoutEffect } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  GitMerge,
} from "lucide-react";
import {
  OPEN_SOURCE_REPOS as repos,
  OPEN_SOURCE_STATS,
} from "../data/openSourceContributions";
import "./explorer.css";

const icons: Record<string, [string, string]> = {
  prism: [
    "#d7baff",
    "M4 0h1v1h-1ZM3 1h1v1h-1ZM4 1h1v1h-1ZM5 1h1v1h-1ZM2 2h1v1h-1ZM3 2h1v1h-1ZM5 2h1v1h-1ZM6 2h1v1h-1ZM1 3h1v1h-1ZM2 3h1v1h-1ZM6 3h1v1h-1ZM7 3h1v1h-1ZM0 4h1v1h-1ZM1 4h1v1h-1ZM4 4h1v1h-1ZM7 4h1v1h-1ZM8 4h1v1h-1ZM0 5h1v1h-1ZM3 5h1v1h-1ZM4 5h1v1h-1ZM5 5h1v1h-1ZM8 5h1v1h-1ZM0 6h1v1h-1ZM1 6h1v1h-1ZM2 6h1v1h-1ZM3 6h1v1h-1ZM4 6h1v1h-1ZM5 6h1v1h-1ZM6 6h1v1h-1ZM7 6h1v1h-1ZM8 6h1v1h-1Z",
  ],
  ecoplay: [
    "#93e9a1",
    "M6 0h1v1h-1ZM7 0h1v1h-1ZM8 0h1v1h-1ZM4 1h1v1h-1ZM5 1h1v1h-1ZM6 1h1v1h-1ZM7 1h1v1h-1ZM8 1h1v1h-1ZM4 2h1v1h-1ZM5 2h1v1h-1ZM7 2h1v1h-1ZM8 2h1v1h-1ZM1 3h1v1h-1ZM4 3h1v1h-1ZM6 3h1v1h-1ZM7 3h1v1h-1ZM0 4h1v1h-1ZM1 4h1v1h-1ZM2 4h1v1h-1ZM5 4h1v1h-1ZM1 5h1v1h-1ZM2 5h1v1h-1ZM3 5h1v1h-1ZM5 5h1v1h-1ZM2 6h1v1h-1ZM3 6h1v1h-1ZM4 6h1v1h-1ZM5 6h1v1h-1ZM4 7h1v1h-1ZM5 7h1v1h-1ZM4 8h1v1h-1ZM5 8h1v1h-1Z",
  ],
  "leetcode-city": [
    "#8ad8ff",
    "M4 0h1v1h-1ZM5 0h1v1h-1ZM2 1h1v1h-1ZM4 1h1v1h-1ZM5 1h1v1h-1ZM1 2h1v1h-1ZM2 2h1v1h-1ZM4 2h1v1h-1ZM5 2h1v1h-1ZM7 2h1v1h-1ZM0 3h1v1h-1ZM1 3h1v1h-1ZM2 3h1v1h-1ZM4 3h1v1h-1ZM5 3h1v1h-1ZM7 3h1v1h-1ZM8 3h1v1h-1ZM0 4h1v1h-1ZM1 4h1v1h-1ZM2 4h1v1h-1ZM4 4h1v1h-1ZM5 4h1v1h-1ZM7 4h1v1h-1ZM8 4h1v1h-1ZM0 5h1v1h-1ZM1 5h1v1h-1ZM2 5h1v1h-1ZM3 5h1v1h-1ZM4 5h1v1h-1ZM5 5h1v1h-1ZM6 5h1v1h-1ZM7 5h1v1h-1ZM8 5h1v1h-1ZM0 6h1v1h-1ZM2 6h1v1h-1ZM3 6h1v1h-1ZM4 6h1v1h-1ZM6 6h1v1h-1ZM8 6h1v1h-1ZM0 7h1v1h-1ZM1 7h1v1h-1ZM2 7h1v1h-1ZM3 7h1v1h-1ZM4 7h1v1h-1ZM5 7h1v1h-1ZM6 7h1v1h-1ZM7 7h1v1h-1ZM8 7h1v1h-1Z",
  ],
  dover: [
    "#ffbd8e",
    "M0 0h1v1h-1ZM1 0h1v1h-1ZM2 0h1v1h-1ZM3 0h1v1h-1ZM4 0h1v1h-1ZM5 0h1v1h-1ZM6 0h1v1h-1ZM0 1h1v1h-1ZM1 1h1v1h-1ZM6 1h1v1h-1ZM7 1h1v1h-1ZM0 2h1v1h-1ZM1 2h1v1h-1ZM7 2h1v1h-1ZM8 2h1v1h-1ZM0 3h1v1h-1ZM1 3h1v1h-1ZM7 3h1v1h-1ZM8 3h1v1h-1ZM0 4h1v1h-1ZM1 4h1v1h-1ZM7 4h1v1h-1ZM8 4h1v1h-1ZM0 5h1v1h-1ZM1 5h1v1h-1ZM6 5h1v1h-1ZM7 5h1v1h-1ZM0 6h1v1h-1ZM1 6h1v1h-1ZM2 6h1v1h-1ZM3 6h1v1h-1ZM4 6h1v1h-1ZM5 6h1v1h-1ZM6 6h1v1h-1Z",
  ],
  bearbot: [
    "#f7db78",
    "M0 0h1v1h-1ZM1 0h1v1h-1ZM7 0h1v1h-1ZM8 0h1v1h-1ZM0 1h1v1h-1ZM1 1h1v1h-1ZM2 1h1v1h-1ZM3 1h1v1h-1ZM4 1h1v1h-1ZM5 1h1v1h-1ZM6 1h1v1h-1ZM7 1h1v1h-1ZM8 1h1v1h-1ZM1 2h1v1h-1ZM2 2h1v1h-1ZM3 2h1v1h-1ZM4 2h1v1h-1ZM5 2h1v1h-1ZM6 2h1v1h-1ZM7 2h1v1h-1ZM1 3h1v1h-1ZM3 3h1v1h-1ZM4 3h1v1h-1ZM5 3h1v1h-1ZM7 3h1v1h-1ZM0 4h1v1h-1ZM1 4h1v1h-1ZM2 4h1v1h-1ZM3 4h1v1h-1ZM4 4h1v1h-1ZM5 4h1v1h-1ZM6 4h1v1h-1ZM7 4h1v1h-1ZM8 4h1v1h-1ZM0 5h1v1h-1ZM1 5h1v1h-1ZM2 5h1v1h-1ZM6 5h1v1h-1ZM7 5h1v1h-1ZM8 5h1v1h-1ZM1 6h1v1h-1ZM2 6h1v1h-1ZM3 6h1v1h-1ZM5 6h1v1h-1ZM6 6h1v1h-1ZM7 6h1v1h-1ZM2 7h1v1h-1ZM3 7h1v1h-1ZM4 7h1v1h-1ZM5 7h1v1h-1ZM6 7h1v1h-1Z",
  ],
  "the-algorithms-java": [
    "#ffafa5",
    "M2 0h1v1h-1ZM5 0h1v1h-1ZM1 1h1v1h-1ZM4 1h1v1h-1ZM2 2h1v1h-1ZM5 2h1v1h-1ZM0 4h1v1h-1ZM1 4h1v1h-1ZM2 4h1v1h-1ZM3 4h1v1h-1ZM4 4h1v1h-1ZM5 4h1v1h-1ZM6 4h1v1h-1ZM7 4h1v1h-1ZM1 5h1v1h-1ZM2 5h1v1h-1ZM3 5h1v1h-1ZM4 5h1v1h-1ZM5 5h1v1h-1ZM6 5h1v1h-1ZM8 5h1v1h-1ZM1 6h1v1h-1ZM2 6h1v1h-1ZM3 6h1v1h-1ZM4 6h1v1h-1ZM5 6h1v1h-1ZM6 6h1v1h-1ZM7 6h1v1h-1ZM2 7h1v1h-1ZM3 7h1v1h-1ZM4 7h1v1h-1ZM5 7h1v1h-1ZM0 8h1v1h-1ZM1 8h1v1h-1ZM2 8h1v1h-1ZM3 8h1v1h-1ZM4 8h1v1h-1ZM5 8h1v1h-1ZM6 8h1v1h-1ZM7 8h1v1h-1Z",
  ],
  "first-contributions": [
    "#9de9de",
    "M1 0h1v1h-1ZM7 0h1v1h-1ZM0 1h1v1h-1ZM1 1h1v1h-1ZM2 1h1v1h-1ZM5 1h1v1h-1ZM6 1h1v1h-1ZM7 1h1v1h-1ZM8 1h1v1h-1ZM0 2h1v1h-1ZM1 2h1v1h-1ZM2 2h1v1h-1ZM3 2h1v1h-1ZM4 2h1v1h-1ZM5 2h1v1h-1ZM6 2h1v1h-1ZM7 2h1v1h-1ZM8 2h1v1h-1ZM1 3h1v1h-1ZM2 3h1v1h-1ZM3 3h1v1h-1ZM4 3h1v1h-1ZM5 3h1v1h-1ZM6 3h1v1h-1ZM7 3h1v1h-1ZM2 4h1v1h-1ZM3 4h1v1h-1ZM4 4h1v1h-1ZM5 4h1v1h-1ZM6 4h1v1h-1ZM3 5h1v1h-1ZM4 5h1v1h-1ZM5 5h1v1h-1ZM4 6h1v1h-1Z",
  ],
};
export function ContributionExplorer() {
  const [index, setIndex] = useState(() =>
    Math.max(
      0,
      repos.findIndex((repo) => repo.id === "ecoplay"),
    ),
  );
  const list = useRef<HTMLDivElement>(null);
  const repo = repos[index];
  function step(direction: number, focus = false) {
    const next = (index + direction + repos.length) % repos.length;
    setIndex(next);
    if (focus)
      list.current
        ?.querySelectorAll("button")
        [next].focus({ preventScroll: true });
  }
  useLayoutEffect(() => {
    const container = list.current!;
    function centerSelection() {
      const active = container.querySelector<HTMLButtonElement>(
        '[aria-pressed="true"]',
      )!;
      const left = active.offsetLeft;
      if (
        left < container.scrollLeft ||
        left + active.offsetWidth > container.scrollLeft + container.clientWidth
      ) {
        container.scrollLeft =
          left - (container.clientWidth - active.offsetWidth) / 2;
      }
    }
    centerSelection();
    const observer = new ResizeObserver(centerSelection);
    observer.observe(container);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div className="explorer">
      <div className="ex-title">
        <div>
          <h2>
            Contribution <span>Explorer</span>
          </h2>
          <p>
            {OPEN_SOURCE_STATS.mergedPRs} merged pull requests across{" "}
            {repos.length} repositories
          </p>
        </div>
        <a
          href="https://github.com/gopaljilab"
          target="_blank"
          rel="noopener noreferrer"
        >
          <GitMerge size={21} /> @gopaljilab
        </a>
      </div>
      <div className="ex-panel">
        <div className="ex-menu">
          <span className="browse-hint">Swipe to browse all {repos.length} repositories →</span>
          <div className="ex-label">
            Repositories <span>PRs</span>
          </div>
          <div
            className="ex-list"
            ref={list}
            role="group"
            aria-label="Repositories"
            onKeyDown={(event) => {
              if (
                ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(
                  event.key,
                )
              ) {
                event.preventDefault();
                step(
                  event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 1,
                  true,
                );
              }
            }}
          >
            {repos.map((item, i) => {
              const [color, path] = icons[item.id] ?? icons.prism;
              return (
                <button
                  key={item.id}
                  aria-pressed={index === i}
                  onClick={() => setIndex(i)}
                >
                  <span style={{ backgroundColor: color }}>
                    <svg
                      aria-hidden="true"
                      viewBox="-1 -1 11 11"
                      width="28"
                      height="28"
                    >
                      <path d={path} />
                    </svg>
                  </span>
                  {item.name}
                  <b>{item.prs.length}</b>
                </button>
              );
            })}
          </div>
        </div>
        <article>
          <div className="ex-scene" aria-live="polite" aria-atomic="true">
            <div>{repo.owner} /</div>
            <h3 className={repo.name.length > 10 ? "ex-long" : ""}>
              <a href={repo.repoUrl} target="_blank" rel="noopener noreferrer">
                {repo.name} <ArrowUpRight />
              </a>
            </h3>
            <span>
              <GitMerge size={17} />
              {repo.prs.length} merged
            </span>
          </div>
          <div className="ex-body">
            <div className="ex-label">
              Pull requests
              <div>
                <button
                  aria-label="Previous repository"
                  onClick={() => step(-1)}
                >
                  <ChevronLeft />
                </button>
                <button aria-label="Next repository" onClick={() => step(1)}>
                  <ChevronRight />
                </button>
              </div>
            </div>
            {repo.prs.length < 3 && <p>{repo.summary}</p>}
            {repo.prs.map((pr) => (
              <a
                className="ex-pr"
                key={pr.prUrl}
                href={pr.prUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  <GitMerge size={17} />#{pr.prNumber}
                </span>
                {pr.title.replace(/^PR #\d+: /, "")}
                <ArrowUpRight size={21} />
              </a>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
