import { useMemo, useState } from 'react';
import { PROJECTS, CONTACT } from '../data.js';
import { useGithub, LANG_COLORS } from '../github.js';
import Heading from './Heading.jsx';
import FlowingMenu from './FlowingMenu.jsx';
import TiltedCard, { TiltedCardLayer } from './TiltedCard.jsx';
import GithubPanel from './GithubSection.jsx';
import Icon from './Icon.jsx';

const ROW = 64;
const GAP = 10;

const preview = (name, [a, b]) => {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 150"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>` +
    `<rect width="330" height="150" fill="url(#g)"/><text x="165" y="86" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="30" fill="#fff">${name.slice(0, 22).toUpperCase().replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text></svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg).replace(/\(/g, '%28').replace(/\)/g, '%29').replace(/'/g, '%27');
};
const colors = (g) => g.match(/#[0-9a-f]{6}/gi) || ['#fcbf0c', '#e8553b'];

export default function Work() {
  const gh = useGithub(CONTACT.githubUser);
  const [selected, setSelected] = useState(PROJECTS[0].t);
  const [lang, setLang] = useState('All');
  const [forks, setForks] = useState(true);

  // one list: featured projects first, then every other repo (no duplicates)
  const all = useMemo(() => {
    const byName = Object.fromEntries(gh.repos.map((r) => [r.name.toLowerCase(), r]));
    const used = new Set();
    const featured = PROJECTS.map((p) => {
      const r = p.repo && byName[p.repo.toLowerCase()];
      if (r) used.add(r.name);
      return { key: p.t, name: p.t, desc: p.d, tags: p.tags, g: p.g, url: r?.url, lang: r?.language, fork: false };
    });
    const rest = gh.repos
      .filter((r) => !used.has(r.name) && r.name.toLowerCase() !== CONTACT.githubUser.toLowerCase())
      .map((r) => {
        const c = LANG_COLORS[r.language] || '#27348b';
        return {
          key: r.name, name: r.name, desc: r.description || 'No description yet.', url: r.url, lang: r.language, fork: r.fork,
          tags: [r.language, r.fork && 'fork', r.stars > 0 && `★ ${r.stars}`].filter(Boolean), g: `linear-gradient(135deg,${c},#1d1114)`,
        };
      });
    return [...featured, ...rest];
  }, [gh.repos]);

  const langs = useMemo(() => ['All', ...new Set(all.map((x) => x.lang).filter(Boolean))], [all]);
  const shown = all.filter((x) => (lang === 'All' || x.lang === lang) && (forks || !x.fork));
  const items = useMemo(
    () => shown.map((x) => ({ text: x.name, meta: x.lang || (x.fork ? 'fork' : ''), image: preview(x.name, colors(x.g)) })),
    [shown]
  );
  const sel = all.find((x) => x.key === selected) || all[0];

  return (
    <main id="view-work">
      <div className="page graph">
        <div className="page-in wk">
          <p className="eyebrow">Projects</p>
          <Heading parts={[{ t: 'Case' }, { t: 'files', em: true }]} />

          <div className="wk-grid">
            <div className="wk-left">
              <div className="gh__bar">
                <div className="gh__chips" role="group" aria-label="Filter by language">
                  {langs.map((l) => <button key={l} type="button" className={l === lang ? 'on' : undefined} onClick={() => setLang(l)}>{l}</button>)}
                </div>
                <label className="gh__forks"><input type="checkbox" checked={forks} onChange={(e) => setForks(e.target.checked)} /> Show forks</label>
              </div>
              {items.length ? (
                <div className="wk-list" style={{ height: items.length * (ROW + GAP) - GAP }}>
                  <FlowingMenu
                    items={items} speed={70} stretch={0.6} magnet={0.2} followCursor={0.4}
                    textColor="#ece6dc" bgColor="transparent" marqueeBgColor="#fcbf0c" marqueeTextColor="#1d1114"
                    showIndex dividers={false} imageShape="rounded" intro={false}
                    activeIndex={shown.findIndex((x) => x.key === sel?.key)}
                    ariaLabel="Projects" onItemClick={(_, i) => setSelected(shown[i].key)}
                  />
                </div>
              ) : <p className="gh__msg">{gh.loading ? 'Loading projects…' : 'No projects match.'}</p>}
            </div>

            <aside className="wk-right">
              {sel && (
                <article className="wk-detail" key={sel.key}>
                  <TiltedCard containerHeight="190px" containerWidth="100%" imageWidth="100%" imageHeight="170px" radius={8}
                    rotateAmplitude={11} scaleOnHover={1.04} glare={0.5} shadow={0.5} captionText="Click to flip" altText={sel.name}
                    backContent={<div className="tc-back"><b>{sel.name}</b><span>{sel.tags.join(' · ')}</span></div>}>
                    <div className="proj-cover" style={{ background: sel.g }}>
                      <TiltedCardLayer depth={26}><span className="proj-cover__title">{sel.name}</span></TiltedCardLayer>
                    </div>
                  </TiltedCard>
                  <div className="wk-info">
                    <div className="tags">{sel.tags.map((t) => <span key={t} className="tagp">{t}</span>)}</div>
                    <h3>{sel.name}
                      {sel.url && <a className="wk-gh" href={sel.url} target="_blank" rel="noreferrer" aria-label={`Open ${sel.name} on GitHub`} title="Open on GitHub"><Icon name="GitHub" /></a>}
                    </h3>
                    <p>{sel.desc}</p>
                  </div>
                </article>
              )}
              <GithubPanel gh={gh} />
            </aside>
          </div>
        </div>
      </div>
    </main>
  );
}
