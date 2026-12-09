// Fetches public GitHub stats for the portfolio and writes src/githubStats.json.
//   npm run github-stats
//   GITHUB_TOKEN=... npm run github-stats   (optional: languages by bytes of code instead)
//
// Languages
//   default      the main language of each of the user's own public repos (forks excluded),
//                read from the public repositories page, so no API rate limit applies.
//   GITHUB_TOKEN bytes of code per language summed across those repos (REST API).
// Contributions
//   the public contribution calendar for the last year.
import { writeFile } from "node:fs/promises";

const USER = "galazel";
const OUT = new URL("../src/githubStats.json", import.meta.url);
const TOKEN = process.env.GITHUB_TOKEN;
const UA = { "User-Agent": "portfolio-stats" };

async function get(url, headers = {}) {
  const res = await fetch(url, { headers: { ...UA, ...headers } });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res;
}

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"').trim();

/** Own (non-fork) public repos with their main language, from the profile's repositories tab. */
async function reposFromHtml() {
  const repos = [];
  for (let page = 1; page < 50; page++) {
    const html = await (await get(`https://github.com/${USER}?tab=repositories&type=source&page=${page}`)).text();
    const items = html.split('itemprop="owns"').slice(1);
    if (items.length === 0) break;
    for (const item of items) {
      const name = /itemprop="name codeRepository"[^>]*>\s*([^<]+)/.exec(item)?.[1];
      const lang = /itemprop="programmingLanguage">([^<]+)/.exec(item)?.[1];
      if (name) repos.push({ name: decode(name), language: lang ? decode(lang) : null });
    }
  }
  return repos;
}

function byMainLanguage(repos) {
  const count = {};
  for (const r of repos) if (r.language) count[r.language] = (count[r.language] || 0) + 1;
  const total = Object.values(count).reduce((a, b) => a + b, 0);
  return Object.entries(count)
    .map(([name, n]) => ({ name, repos: n, share: n / total }))
    .sort((a, b) => b.repos - a.repos || a.name.localeCompare(b.name));
}

async function byBytes() {
  const api = { Accept: "application/vnd.github+json", Authorization: `Bearer ${TOKEN}` };
  const list = [];
  for (let page = 1; ; page++) {
    const batch = await (await get(`https://api.github.com/users/${USER}/repos?per_page=100&page=${page}&type=owner`, api)).json();
    list.push(...batch.filter((r) => !r.fork));
    if (batch.length < 100) break;
  }
  const bytes = {};
  const repos = {};
  for (const r of list) {
    const langs = await (await get(r.languages_url, api)).json();
    for (const [lang, n] of Object.entries(langs)) {
      bytes[lang] = (bytes[lang] || 0) + n;
      repos[lang] = (repos[lang] || 0) + 1;
    }
  }
  const total = Object.values(bytes).reduce((a, b) => a + b, 0);
  const languages = Object.entries(bytes)
    .map(([name, b]) => ({ name, bytes: b, repos: repos[name], share: b / total }))
    .sort((a, b) => b.bytes - a.bytes);
  return { repoCount: list.length, languages };
}

async function contributions() {
  const html = await (await get(`https://github.com/users/${USER}/contributions`)).text();
  // Day cell: data-date="YYYY-MM-DD" id="contribution-day-component-R-C" data-level="0-4"
  // Tooltip:  <tool-tip for="contribution-day-component-R-C">N contributions on …</tool-tip>
  const counts = {};
  for (const m of html.matchAll(/<tool-tip[^>]*for="(contribution-day-component-[\d-]+)"[^>]*>([^<]*)</g)) {
    const n = /^(\d+) contribution/.exec(m[2].trim());
    counts[m[1]] = n ? Number(n[1]) : 0;
  }
  const days = [];
  for (const m of html.matchAll(/data-date="(\d{4}-\d{2}-\d{2})"\s+id="(contribution-day-component-[\d-]+)"\s+data-level="(\d)"/g)) {
    days.push({ date: m[1], count: counts[m[2]] ?? 0, level: Number(m[3]) });
  }
  if (days.length === 0) throw new Error("No contribution days found: GitHub's page markup may have changed.");
  days.sort((a, b) => a.date.localeCompare(b.date));
  return { total: days.reduce((a, d) => a + d.count, 0), days };
}

let repoCount, languages;
if (TOKEN) {
  ({ repoCount, languages } = await byBytes());
} else {
  const repos = await reposFromHtml();
  repoCount = repos.length;
  languages = byMainLanguage(repos);
}

const stats = {
  user: USER,
  fetchedAt: new Date().toISOString(),
  repoCount,
  languageBasis: TOKEN ? "bytes" : "repos",
  languages,
  contributions: await contributions(),
};
await writeFile(OUT, JSON.stringify(stats, null, 2) + "\n");
console.log(`Wrote ${languages.length} languages from ${repoCount} repos and ${stats.contributions.days.length} days (${stats.contributions.total} contributions).`);
