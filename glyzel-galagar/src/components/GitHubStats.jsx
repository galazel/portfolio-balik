import React from "react";
import stats from "../githubStats.json";

const TOP_LANGUAGES = 7;
const fmtDay = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
const fmtMonth = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
const fmtUpdated = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "Asia/Manila" });
const pct = (x) => `${Math.round(x * 100)}%`;
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** Floating tooltip that follows the hovered mark. */
function useTooltip() {
  const [tip, setTip] = React.useState(null);
  const show = (e, content) => {
    const box = e.currentTarget.closest(".gh-card").getBoundingClientRect();
    const r = e.currentTarget.getBoundingClientRect();
    setTip({ x: r.left + r.width / 2 - box.left, y: r.top - box.top, content });
  };
  const hide = () => setTip(null);
  const node = tip && (
    <div className="gh-tip" style={{ left: tip.x, top: tip.y }} role="status">{tip.content}</div>
  );
  return { show, hide, node };
}

function LanguageChart() {
  const { show, hide, node } = useTooltip();
  const all = stats.languages;
  const top = all.slice(0, TOP_LANGUAGES);
  const rest = all.slice(TOP_LANGUAGES);
  const rows = rest.length
    ? [...top, { name: "Other", repos: rest.reduce((a, l) => a + l.repos, 0), share: rest.reduce((a, l) => a + l.share, 0), note: rest.map((l) => l.name).join(", ") }]
    : top;
  const max = Math.max(...rows.map((r) => r.share));
  const byBytes = stats.languageBasis === "bytes";

  return (
    <figure className="gh-card reveal">
      <figcaption className="gh-head">
        <h3>Most used languages</h3>
        <p>{byBytes ? "Share of code across my public repositories" : `Main language of my ${stats.repoCount} public repositories`}</p>
      </figcaption>
      <ul className="lang-list">
        {rows.map((r) => {
          const label = byBytes ? pct(r.share) : `${r.repos}`;
          const detail = `${r.name}: ${plural(r.repos, "repo")}, ${pct(r.share)}${r.note ? ` (${r.note})` : ""}`;
          return (
            <li key={r.name} className="lang-row" tabIndex={0} aria-label={detail}
              onMouseEnter={(e) => show(e, detail)} onMouseLeave={hide} onFocus={(e) => show(e, detail)} onBlur={hide}>
              <span className="lang-name">{r.name}</span>
              <span className="lang-track"><span className={`lang-bar${r.name === "Other" ? " lang-bar--other" : ""}`} style={{ width: `${(r.share / max) * 100}%` }} /></span>
              <span className="lang-value">{label}<small>{byBytes ? "" : ` · ${pct(r.share)}`}</small></span>
            </li>
          );
        })}
      </ul>
      {node}
    </figure>
  );
}

function streaks(days) {
  let longest = 0, run = 0;
  for (const d of days) { run = d.count > 0 ? run + 1 : 0; longest = Math.max(longest, run); }
  let current = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) current++;
    else if (i === days.length - 1) continue; // today may not have activity yet
    else break;
  }
  return { longest, current };
}

function ContributionMap() {
  const { show, hide, node } = useTooltip();
  const { days, total } = stats.contributions;
  const CELL = 11, GAP = 3, STEP = CELL + GAP, LEFT = 28, TOP = 18;

  // Columns are weeks starting on Sunday, like GitHub.
  const first = new Date(days[0].date + "T00:00:00Z");
  const offset = first.getUTCDay();
  const cells = days.map((d, i) => {
    const idx = i + offset;
    return { ...d, col: Math.floor(idx / 7), row: idx % 7 };
  });
  const weeks = cells[cells.length - 1].col + 1;
  const months = [];
  for (const c of cells) {
    const dt = new Date(c.date + "T00:00:00Z");
    if (dt.getUTCDate() <= 7 && c.row === 0 || (c === cells[0] && dt.getUTCDate() <= 21)) {
      const label = fmtMonth.format(dt);
      if (!months.length || months[months.length - 1].label !== label) months.push({ label, col: c.col });
    }
  }
  const width = LEFT + weeks * STEP, height = TOP + 7 * STEP;
  const active = days.filter((d) => d.count > 0).length;
  const { longest, current } = streaks(days);
  const best = days.reduce((a, d) => (d.count > a.count ? d : a), days[0]);

  return (
    <figure className="gh-card gh-card--wide reveal">
      <figcaption className="gh-head">
        <h3>Contributions in the last year</h3>
        <p>
          <a href={`https://github.com/${stats.user}`} target="_blank" rel="noreferrer">github.com/{stats.user}</a>
        </p>
      </figcaption>

      <div className="gh-stats">
        <div><strong>{total.toLocaleString()}</strong><span>contributions</span></div>
        <div><strong>{active}</strong><span>active days</span></div>
        <div><strong>{longest}</strong><span>longest streak (days)</span></div>
        <div><strong>{best.count}</strong><span>busiest day · {fmtDay.format(new Date(best.date + "T00:00:00Z")).replace(/^\w+, /, "")}</span></div>
      </div>

      <div className="heatmap-scroll">
        <svg className="heatmap" viewBox={`0 0 ${width} ${height}`} role="img"
          aria-label={`${total} contributions in the last year across ${active} active days. Longest streak ${longest} days, current streak ${current} days.`}>
          {months.map((m) => (
            <text key={m.label + m.col} x={LEFT + m.col * STEP} y={11} className="hm-axis">{m.label}</text>
          ))}
          {[["Mon", 1], ["Wed", 3], ["Fri", 5]].map(([t, r]) => (
            <text key={t} x={0} y={TOP + r * STEP + CELL - 2} className="hm-axis">{t}</text>
          ))}
          {cells.map((c) => {
            const text = `${c.count === 0 ? "No" : c.count} contribution${c.count === 1 ? "" : "s"} on ${fmtDay.format(new Date(c.date + "T00:00:00Z"))}`;
            return (
              <rect key={c.date} x={LEFT + c.col * STEP} y={TOP + c.row * STEP} width={CELL} height={CELL} rx={2}
                className={`hm-cell hm-l${c.level}`} tabIndex={-1}
                onMouseEnter={(e) => show(e, text)} onMouseLeave={hide}>
                <title>{text}</title>
              </rect>
            );
          })}
        </svg>
      </div>

      <div className="hm-legend" aria-hidden="true">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((l) => <i key={l} className={`hm-cell hm-l${l}`} />)}
        <span>More</span>
      </div>
      {node}
    </figure>
  );
}

export default function GitHubStats() {
  return (
    <div className="gh-grid">
      <ContributionMap />
      <LanguageChart />
      <p className="gh-note">From public GitHub data, updated {fmtUpdated.format(new Date(stats.fetchedAt))}.</p>
    </div>
  );
}
