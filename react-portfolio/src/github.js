import { useEffect, useState } from 'react';

const TTL = 60 * 60 * 1000; // cache for one hour so we stay under GitHub's anonymous rate limit

async function cached(key, loader) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const { t, data } = JSON.parse(raw);
      if (Date.now() - t < TTL) return data;
    }
  } catch { /* ignore */ }
  const data = await loader();
  try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), data })); } catch { /* ignore */ }
  return data;
}

async function getJson(url) {
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return res.json();
}

async function loadRepos(user) {
  const all = [];
  for (let page = 1; page <= 5; page++) {
    const batch = await getJson(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed&page=${page}`);
    all.push(...batch);
    if (batch.length < 100) break;
  }
  return all
    .map((r) => ({
      id: r.id, name: r.name, description: r.description, url: r.html_url, language: r.language,
      stars: r.stargazers_count, forks: r.forks_count, fork: r.fork, pushed: r.pushed_at, topics: r.topics || [],
    }))
    .sort((a, b) => new Date(b.pushed) - new Date(a.pushed));
}

async function loadContributions(user) {
  // Public mirror of the contribution calendar (GitHub has no tokenless API for it).
  const data = await getJson(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`);
  return { total: data.total?.lastYear ?? 0, days: data.contributions };
}

export function useGithub(user) {
  const [state, setState] = useState({ loading: true, repos: [], contrib: null, error: null });
  useEffect(() => {
    let live = true;
    Promise.allSettled([cached(`gh-repos-${user}`, () => loadRepos(user)), cached(`gh-contrib-${user}`, () => loadContributions(user))])
      .then(([r, c]) => {
        if (!live) return;
        setState({
          loading: false,
          repos: r.status === 'fulfilled' ? r.value : [],
          contrib: c.status === 'fulfilled' ? c.value : null,
          error: r.status === 'rejected' && c.status === 'rejected' ? 'GitHub could not be reached right now.' : null,
          repoError: r.status === 'rejected',
          contribError: c.status === 'rejected',
        });
      });
    return () => { live = false; };
  }, [user]);
  return state;
}

export function summarize(days) {
  let max = 0, active = 0, run = 0, longest = 0, best = null;
  for (const d of days) {
    if (d.count > max) { max = d.count; best = d; }
    if (d.count > 0) { active++; run++; longest = Math.max(longest, run); } else run = 0;
  }
  let current = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) current++;
    else if (i === days.length - 1) continue; // today may not have commits yet
    else break;
  }
  return { max, active, longest, current, best };
}

export const LANG_COLORS = {
  TypeScript: '#3178c6', JavaScript: '#f1e05a', Python: '#3572a5', Dart: '#00b4ab', 'Jupyter Notebook': '#da5b0b',
  HTML: '#e34c26', CSS: '#563d7c', Java: '#b07219', 'C++': '#f34b7d', C: '#555555', Shell: '#89e051',
};
