import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, rm } from '../lib.js';
import { FOLDS } from '../data.js';
import DeskArt from './DeskArt.jsx';
import ScrollVelocity from './ScrollVelocity.jsx';
import Icon from './Icon.jsx';
import SplitText from './SplitText.jsx';
import RotatingText from './RotatingText.jsx';

const WORD = 'PORTFOLIO';
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const ROLES = ['LLM', 'RAG', 'Agentic AI'];
const TAPE = Array.from({ length: 16 });

function Tape({ id, two }) {
  return (
    <div className={'tape' + (two ? ' two' : '')} aria-hidden="true">
      <div className="track" id={id}>{TAPE.map((_, i) => <span key={i}>Featured case study&nbsp;·</span>)}</div>
    </div>
  );
}

function Fold({ f, i, open, setOpen }) {
  const cover = useRef(null);
  const isOpen = open === i;
  return (
    <div className={`fold ${f.cls}${isOpen ? ' open' : ''}`} data-i={i}>
      <div className="sheet"><em>{f.sheet}</em></div>
      <button className="cover" type="button" ref={cover} aria-expanded={isOpen} aria-label={f.aria}
        onClick={(e) => { e.stopPropagation(); setOpen(isOpen ? -1 : i); }}>
        {f.tagImg && <img className="fold-tag" src={f.tagImg} alt="" aria-hidden="true" />}
        <span className="label">{f.label}{f.sub && <small>{f.sub}</small>}</span>
      </button>
      <div className="card" role="group" aria-label={f.title}>
        <button className="close" type="button" aria-label="Close"
          onClick={(e) => { e.stopPropagation(); setOpen(-1); cover.current.focus(); }}>×</button>
        {f.icons
          ? <div className="shot icons">{f.icons.map((n) => <Icon key={n} name={n} />)}</div>
          : <div className="shot" style={{ '--sh': f.sh }}>{f.shot}</div>}
        <h4>{f.title}</h4>
        <p>{f.desc}</p>
        <a className="go" href={f.href}>{f.go}</a>
      </div>
    </div>
  );
}

export default function Home() {
  const root = useRef(null);
  const [open, setOpen] = useState(-1);

  // close folds on outside click / Escape
  useEffect(() => {
    const onClick = (e) => { if (!e.target.closest('.fold.open')) setOpen(-1); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(-1); };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey); };
  }, []);

  // all GSAP animation, scoped to this view and reverted on unmount
  useEffect(() => {
    if (rm) return;
    const el = root.current;
    let intervalId;
    let stagePointer, stageEl;

    const flipTiles = () => {
      el.querySelectorAll('.tiles b').forEach((tile, i) => {
        const tl = gsap.timeline({ delay: i * 0.07 });
        tl.to(tile, { rotationX: 90, duration: 0.16, ease: 'power1.in', onComplete: () => { tile.textContent = CHARS[Math.floor(Math.random() * 26)]; } })
          .to(tile, { rotationX: 270, duration: 0.01 })
          .to(tile, { rotationX: 360, duration: 0.16, ease: 'power1.out' })
          .to(tile, { rotationX: 90, duration: 0.16, delay: 0.5 + Math.random() * 0.4, ease: 'power1.in', onComplete: () => { tile.textContent = WORD[i]; } })
          .to(tile, { rotationX: 270, duration: 0.01 })
          .to(tile, { rotationX: 360, duration: 0.18, ease: 'back.out(2)' })
          .set(tile, { rotationX: 0 });
      });
    };

    const ctx = gsap.context(() => {
      // tape
      const tapeTweens = [
        gsap.to('#tapeA', { xPercent: -50, duration: 30, ease: 'none', repeat: -1 }),
        gsap.to('#tapeB', { xPercent: -50, duration: 42, ease: 'none', repeat: -1 }),
      ];
      ScrollTrigger.create({
        onUpdate: (s) => {
          const v = Math.min(Math.abs(s.getVelocity()) / 260, 7), d = s.direction || 1;
          tapeTweens.forEach((t, i) => {
            gsap.to(t, { timeScale: (i ? -1 : 1) * d * (1 + v), duration: 0.25, overwrite: true,
              onComplete: () => gsap.to(t, { timeScale: i ? -1 : 1, duration: 1.2 }) });
          });
        },
      });

      // intro
      gsap.fromTo('.panel', { scale: 0.55, opacity: 0, rotation: (i) => (i % 2 ? -6 : 6) }, { scale: 1, opacity: 1, rotation: 0, duration: 0.65, ease: 'back.out(1.7)', stagger: 0.08, clearProps: 'transform,opacity' });
      gsap.fromTo('#figure', { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, delay: 0.35, ease: 'power3.out' });
      gsap.fromTo('.txt small', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: 1.5, stagger: 0.12, ease: 'power2.out' });
      gsap.fromTo('#hey span', { opacity: 0, y: 10, scale: 0.6 }, { opacity: 1, y: 0, scale: 1, duration: 0.35, stagger: 0.13, delay: 1.2, ease: 'back.out(2.2)' });

      gsap.delayedCall(0.5, () => ctx.add(flipTiles));

      // idle loops
      gsap.to('#figure', { y: '-=5', duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      intervalId = setInterval(() => { if (window.scrollY < 200) ctx.add(flipTiles); }, 9000);

      // pointer parallax
      stageEl = el.querySelector('#stage');
      const fig = el.querySelector('#figure');
      const fx = gsap.quickTo(fig, 'rotation', { duration: 0.8, ease: 'power3' });
      stagePointer = (e) => {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        const r = stageEl.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
        fx(nx * 3);
        gsap.to(fig, { x: nx * -14, duration: 0.8, overwrite: 'auto', ease: 'power3.out' });
        gsap.to('.txt', { x: nx * 8, y: ny * 6, duration: 0.8, overwrite: 'auto', ease: 'power3.out' });
      };
      stageEl.addEventListener('pointermove', stagePointer);

      // scroll parallax
      const st = { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('#figure', { scale: 1.05, transformOrigin: '50% 100%', ease: 'none', scrollTrigger: st });
      gsap.to('.p1,.p3,.p4', { yPercent: -6, ease: 'none', scrollTrigger: st });
      gsap.to('.p2,.p5,.p6', { yPercent: 6, ease: 'none', scrollTrigger: st });

      // desk
      gsap.from('.fold', { y: 90, opacity: 0, rotation: (i) => [-14, 12, -10][i], duration: 0.9, stagger: 0.14, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '#dstage', start: 'top 90%', once: true } });
    }, root);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      window.removeEventListener('load', onLoad);
      clearInterval(intervalId);
      if (stageEl) stageEl.removeEventListener('pointermove', stagePointer);
      ctx.revert();
    };
  }, []);

  return (
    <main id="view-home" ref={root}>
      <header className="hero graph" id="home">
        <div className="stage" id="stage">
          <div className="u panel p1"><img className="bg pos-chai" src="/assets/chai.webp" alt="" /></div>
          <div className="u panel p2"><img className="bg pos-yjhd" src="/assets/yjhd.webp" alt="" /></div>
          <div className="u panel plate" aria-label="Portfolio">
            <div className="tiles" id="tiles" aria-hidden="true">{WORD.split('').map((c, i) => <b key={i}>{c}</b>)}</div>
          </div>
          <div className="u panel p3"><img className="bg pos-concert" src="/assets/concert.webp" alt="" loading="eager" /></div>
          <div className="u panel p4"><img className="bg" src="/assets/albums.webp" alt="" /></div>
          <div className="u panel p6"><img className="bg" src="/assets/annapurna.webp" alt="" /></div>
          <div className="u panel p5"><img className="bg pos-znmd" src="/assets/znmd.webp" alt="" /></div>
          <div className="u figure" id="figure"><img src="/assets/figure.webp" alt="Atharva, illustrated, arms crossed in a navy suit" /></div>
          <div className="u txt">
            <span className="hey" id="hey" aria-label="Hey!">{'Hey!'.split('').map((c, i) => <span key={i}>{c}</span>)}</span>
            <SplitText tag="h1" text="I'm Atharva" effect="flip" trigger="load" delay={55} duration={1} textAlign="left" />
            <div className="roles">
              <RotatingText texts={ROLES} effect="flip" highlight highlightColor="#fcbf0c" rotationInterval={2200} staggerDuration={0.025} />
              <span>engineer</span>
            </div>
            <SplitText tag="p" text="AI Systems Engineer building LLM apps, RAG pipelines and multi-agent systems for the enterprise." effect="blur" splitType="words" trigger="load" delay={60} duration={0.8} textAlign="left" />
            <small>Born in Jalgaon, built in Mumbai</small>
          </div>
        </div>
        <div className="band"><Tape id="tapeB" two /><Tape id="tapeA" /></div>
      </header>

      <section className="desk" id="projects" aria-label="Featured case studies">
        <div className="desk-velocity" aria-hidden="true">
          <ScrollVelocity
            texts={['Ideas to Execution', 'Ideas to Execution', 'Ideas to Execution', 'Ideas to Execution']}
            velocity={70}
            skewWithVelocity={10}
            color="#ffffff"
            className="desk-velocity__text"
            separator="·"
            numCopies={6}
          />
        </div>
        <div className="dstage" id="dstage">
          <DeskArt />
          {FOLDS.map((f, i) => <Fold key={f.label} f={f} i={i} open={open} setOpen={setOpen} />)}
        </div>
      </section>
    </main>
  );
}
