import { useEffect, useRef } from 'react';
import { gsap, rm } from '../lib.js';
import { DATA } from '../data.js';
import Icon from './Icon.jsx';
import Heading from './Heading.jsx';
import CountUp from './CountUp.jsx';
import GlareHover from './GlareHover.jsx';
import Magnet from './Magnet.jsx';
import ScrollStack, { ScrollStackItem } from './ScrollStack.jsx';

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

  useEffect(() => {
    if (rm) return;
    const ctx = gsap.context(() => {}, root);
    const play = () => {
      gsap.fromTo('.stat', { y: 30, rotation: (i) => (i % 2 ? 4 : -4), opacity: 0 }, { y: 0, rotation: (i) => (i % 2 ? 1 : -1), opacity: 1, duration: 0.7, stagger: 0.1, ease: 'back.out(1.6)' });
      gsap.fromTo('.skcat', { y: 60, opacity: 0, rotation: (i) => (i % 2 ? 6 : -6) }, { y: 0, opacity: 1, rotation: (i) => (i % 2 ? 0.8 : -0.8), duration: 0.8, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '#skills', start: 'top 85%' } });
      gsap.fromTo('.chip', { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, stagger: 0.025, ease: 'back.out(2)', scrollTrigger: { trigger: '#skills', start: 'top 80%' } });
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
          <div className="skgrid" id="skills">
            {DATA.skills.map((k) => (
              <GlareHover key={k.t} className="skcat" background="var(--bg)" borderRadius="0" variant="sheen" glareOpacity={0.45} glareSize={34} transitionDuration={800} style={{ '--bg': k.c }}>
                <h4>{k.t}</h4>
                <div className="chips">{k.i.map((c) => <span key={c} className="chip"><Icon name={c} />{c}</span>)}</div>
              </GlareHover>
            ))}
          </div>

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

          <div className="xcta"><span>Like what you see?</span><Magnet padding={90} magnetStrength={3}><a href="#contact" className="go2">Let's talk</a></Magnet></div>
        </div>
      </div>
    </main>
  );
}
