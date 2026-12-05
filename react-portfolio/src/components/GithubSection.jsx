import { lazy, Suspense, useMemo } from 'react';
import { summarize } from '../github.js';
import { CONTACT } from '../data.js';

const Graph = lazy(() => import('./ContributionGraph3D.jsx'));

export default function GithubPanel({ gh }) {
  const { loading, repos, contrib, contribError } = gh;
  const stats = useMemo(() => (contrib ? summarize(contrib.days) : null), [contrib]);
  return (
    <section className="gh" aria-labelledby="gh-title">
      <h3 className="sec gh__title" id="gh-title">@{CONTACT.githubUser}</h3>
      <div className="gh__stats">
        <div><b>{loading ? '…' : repos.length}</b><span>Repositories</span></div>
        <div><b>{contrib ? contrib.total : '…'}</b><span>Contributions</span></div>
        <div><b>{stats ? stats.longest : '…'}</b><span>Longest streak</span></div>
        <div><b>{stats ? stats.max : '…'}</b><span>Best day</span></div>
      </div>
      <div className="gh__graph">
        {contribError && !loading ? (
          <p className="gh__msg">Could not load the graph. <a href={`https://github.com/${CONTACT.githubUser}`} target="_blank" rel="noreferrer">View on GitHub</a>.</p>
        ) : contrib ? (
          <Suspense fallback={<p className="gh__msg">Loading 3D graph…</p>}><Graph days={contrib.days} /></Suspense>
        ) : <p className="gh__msg">Loading contributions…</p>}
      </div>
    </section>
  );
}
