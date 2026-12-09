import { useEffect, useRef, useState } from 'react';
import { gsap, rm } from '../lib.js';
import { DATA } from '../data.js';
import Icon from './Icon.jsx';
import Heading from './Heading.jsx';
import CountUp from './CountUp.jsx';
import GlareHover from './GlareHover.jsx';
import Magnet from './Magnet.jsx';
import ScrollStack, { ScrollStackItem } from './ScrollStack.jsx';
import LogoLoop from './LogoLoop.jsx';
import Folder from './Folder.jsx';
import Stack from './Stack.jsx';
import VintageLaptop from './VintageLaptop.jsx';

const SKILL_LOGOS = DATA.skills.flatMap((k) =>
  k.i.map((name) => ({
    title: name,
    hoverColor: '#27348b',
    node: (
      <span className="sk-loop__chip" style={{ '--bg': k.c }}>
        <Icon name={name} />
        <span>{name}</span>
      </span>
    ),
  }))
);

function XCard({ x, i = 0, stack = false }) {
  if (x.add) {
    return <div className="xcard ghost"><span className="stamp">+</span><div><p className="org">{x.add}</p></div></div>;
  }
  const ini = (x.o || x.r).replace(/[^A-Za-z0-9]/g, '').slice(0, 2).toUpperCase();
  const body = (
    <>
      <span className="stamp">{ini}</span>
      <div>
        <h4>{x.r}{x.st && <em className="st">{x.st}</em>}</h4>
        <p className="org">{x.o}</p>
        {x.b && <ul>{x.b.map((t) => <li key={t}>{t}</li>)}</ul>}
      </div>
    </>
  );
  if (stack) {
    return <ScrollStackItem itemClassName={`xcard s${i % 3}${i % 2 ? ' alt' : ''}`}>{body}</ScrollStackItem>;
  }
  return <article className={'xcard' + (x.r.startsWith('Add ') ? ' ghost' : '')}>{body}</article>;
}

export default function Experience() {
  const root = useRef(null);
  const [activeCat, setActiveCat] = useState(null);
  const [stackIdx, setStackIdx] = useState(0);

  useEffect(() => {
    if (!activeCat) return;
    const onKey = (e) => { if (e.key === 'Escape') setActiveCat(null); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [activeCat]);

  useEffect(() => {
    if (rm) return;
    const ctx = gsap.context(() => {}, root);
    const play = () => {
      gsap.fromTo('.stat', { y: 30, rotation: (i) => (i % 2 ? 4 : -4), opacity: 0 }, { y: 0, rotation: (i) => (i % 2 ? 1 : -1), opacity: 1, duration: 0.7, stagger: 0.1, ease: 'back.out(1.6)' });
      gsap.fromTo('.skfold', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '#skills', start: 'top 85%' } });
      gsap.fromTo('.duo .xcard', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, scrollTrigger: { trigger: '.duo', start: 'top 85%' } });
    };
    const t = setTimeout(() => ctx.add(play), 80);
    return () => { clearTimeout(t); ctx.revert(); };
  }, []);

  return (
    <main id="view-experience" ref={root}>
      <div className="page graph">
        <div className="page-in wide">
          <p className="eyebrow">Experience</p>
          <Heading parts={[{ t: 'The' }, { t: 'résumé', em: true }, { t: ', unfolded' }]} />

          <div className="stats" id="stats">
            {DATA.stats.map((x) => <GlareHover key={x.l} className="stat" background="var(--blue)" borderRadius="0" variant="streak" glareOpacity={0.4} glareSize={28} transitionDuration={750}><b><CountUp to={x.n} mode="roll" easing="spring" duration={1.4} trigger="view" replayOnHover /></b><span>{x.l}</span></GlareHover>)}
          </div>

          <h3 className="sec" id="sec-skills">Skills</h3>
          <div className="sk-loop">
            <LogoLoop
              logos={SKILL_LOGOS}
              speed={85}
              direction="left"
              logoHeight={26}
              gap={16}
              hoverSpeed={0}
              scaleOnHover
              fadeOut
              draggable
              ariaLabel="Technical skills"
            />
          </div>

          <div className="skfolders" id="skills">
            {DATA.skills.map((k) => (
              <div
                key={k.t}
                className="skfold"
                onClick={() => { setActiveCat(k); setStackIdx(0); }}
              >
                <Folder
                  color={k.c}
                  paperColor="#fbfbfe"
                  theme="light"
                  variant="solid"
                  mode="flap"
                  layout="spread"
                  size={0.92}
                  label={k.t.split(' ')[0]}
                  tabPosition="right"
                  open={false}
                  peek
                  draggable={false}
                  zoomOnClick={false}
                >
                  {k.i.slice(0, 4).map((c) => (
                    <div key={c} className="skdoc" style={{ '--bg': k.c }}>
                      <span className="skdoc__icon"><Icon name={c} /></span>
                      <b className="skdoc__name">{c}</b>
                      <small className="skdoc__cat">{k.t}</small>
                    </div>
                  ))}
                </Folder>
                <div className="skfold__meta">
                  <h4>{k.t}</h4>
                  <span>{k.i.length} skills · click to open stack</span>
                </div>
              </div>
            ))}
          </div>

          {activeCat && (
            <div className="skmodal" role="dialog" aria-modal="true" aria-label={activeCat.t} onClick={() => setActiveCat(null)}>
              <div className="skmodal__box" onClick={(e) => e.stopPropagation()}>
                <div className="skmodal__head">
                  <div>
                    <span className="skmodal__eyebrow">{activeCat.t}</span>
                    <small>{stackIdx + 1} / {activeCat.i.length} · drag, flick or click card</small>
                  </div>
                  <button type="button" className="skmodal__close" aria-label="Close skill stack" onClick={() => setActiveCat(null)}>×</button>
                </div>
                <div className="skmodal__stage">
                  <Stack
                    key={activeCat.t}
                    layout="fan"
                    visible={4}
                    spread={0.65}
                    depth={0.45}
                    radius={16}
                    frame={4}
                    frameColor="#1d1114"
                    sendToBackOnClick
                    onChange={setStackIdx}
                    cards={activeCat.i.map((c, idx) => (
                      <div key={c} className="skstack-card" style={{ '--bg': activeCat.c }}>
                        <div className="skstack-card__top">
                          <span>0{idx + 1}</span>
                          <small>{activeCat.t}</small>
                        </div>
                        <div className="skstack-card__icon">
                          <Icon name={c} />
                        </div>
                        <h4 className="skstack-card__name">{c}</h4>
                      </div>
                    ))}
                  />
                </div>
              </div>
            </div>
          )}

          <h3 className="sec" id="sec-history">Experience</h3>
          <div id="timeline">
            <ScrollStack useWindowScroll stackPosition="18%" itemDistance={80} itemStackDistance={22} itemScale={0.04} baseScale={0.85} dimAmount={0.12} holdDistance={120}>
              {DATA.work.filter((x) => !x.add).map((x, i) => <XCard key={i} x={x} i={i} stack />)}
            </ScrollStack>
            {DATA.work.filter((x) => x.add).map((x, i) => <XCard key={i} x={x} />)}
          </div>

          <div className="duo">
            <div><h3 className="sec">Education</h3><div id="edu">{DATA.edu.map((x, i) => <XCard key={i} x={x} />)}</div></div>
            <div><h3 className="sec">Certifications &amp; wins</h3><div id="certs">{DATA.certs.map((x, i) => <XCard key={i} x={x} />)}</div></div>
          </div>

          <h3 className="sec">LinkedIn</h3>
          <VintageLaptop />

          <div className="xcta"><span>Like what you see?</span><Magnet padding={90} magnetStrength={3}><a href="#contact" className="go2">Let's talk</a></Magnet></div>
        </div>
      </div>
    </main>
  );
}
