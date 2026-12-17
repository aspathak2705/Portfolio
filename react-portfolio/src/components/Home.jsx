import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, rm } from '../lib.js';
import PaperCrumple from './PaperCrumple.jsx';

const BEATS = [
  {
    id: 'portfolio',
    word: 'PORTFOLIO',
    lines: ['PORTFOLIO'],
    theme: 'light',
    note: 'crafted by hand',
    mascot: '/assets/mascots/intro.png',
    tags: ['AI Systems', 'RAG & Agents', 'FastAPI', 'Chai Lover'],
  },
  {
    id: 'programmer',
    word: 'AI ENGINEER',
    lines: ['AI', 'ENGINEER'],
    tagline: 'Production RAG, multi-agent pipelines & low-latency APIs',
    theme: 'blue',
    note: 'only cool stuff',
    mascot: '/assets/mascots/laptop.png',
    tags: ['Python', 'PyTorch', 'LangGraph', 'FastAPI'],
  },
  {
    id: 'architect',
    word: 'ARCHITECT',
    lines: ['ARCHITECT'],
    tagline: 'Designing resilient cloud-native & event-driven systems',
    theme: 'light',
    note: 'thinking in systems',
    mascot: '/assets/mascots/architect.png',
    tags: ['RAG Pipelines', 'Multi-Agent', 'Vector DB', 'APIs'],
  },
  {
    id: 'solver',
    word: 'PROBLEM SOLVER',
    lines: ['PROBLEM', 'SOLVER'],
    tagline: 'Breaking complex bottlenecks into clean, testable code',
    theme: 'blue',
    note: 'every bug fixed',
    mascot: '/assets/mascots/cube.png',
    tags: ['Architecture', 'Edge Cases', 'Debugging', 'Clean Systems'],
  },
  {
    id: 'learner',
    word: 'FAST LEARNER',
    lines: ['FAST', 'LEARNER'],
    tagline: 'From research papers to shipped prototypes in days',
    theme: 'light',
    note: 'always mid-chapter',
    mascot: '/assets/mascots/book.png',
    tags: ['Transformers', 'GraphRAG', 'NVIDIA NIM', 'Research'],
  },
  {
    id: 'chai',
    word: 'CHAI LOVER',
    lines: ['CHAI', 'LOVER'],
    tagline: 'Strong ginger chai powering late-night deep work',
    theme: 'blue',
    note: 'fueled by strong chai',
    mascot: '/assets/mascots/chai.png',
    tags: ['Warm Cups', 'Late Nights', 'Pixel Polish', 'Good Vibes'],
  },
  {
    id: 'jack',
    word: 'JACK OF ALL TRADES',
    lines: ['JACK OF', 'ALL TRADES'],
    tagline: 'Full-stack craft spanning AI, UI engineering & product',
    theme: 'light',
    note: 'every hat, one craft',
    mascot: '/assets/mascots/jack.png',
    tags: ['Design', 'Engineering', 'AI Systems', 'Product'],
  },
  {
    id: 'builder',
    word: 'BUILDER',
    lines: ['BUILDER'],
    tagline: 'Turning bold ideas into fast, tactile web experiences',
    theme: 'blue',
    note: 'shipping & iterating',
    mascot: '/assets/mascots/phone.png',
    tags: ['Jalgaon → Mumbai', 'KONE AI Intern', 'Open to Build', '2026'],
  },
];

const MASCOT_SRCS = BEATS.map((b) => b.mascot);

const TornEdge = ({ theme }) => (
  <img
    className="seq__torn-img"
    src={theme === 'blue' ? '/assets/torn-blue.png' : '/assets/torn-light.png'}
    alt=""
    aria-hidden="true"
    draggable={false}
  />
);

function RightWord({ lines, word, tagline }) {
  return (
    <div className="gulaal" aria-label={word}>
      {lines.map((line, rIdx) => (
        <div key={rIdx} className="gulaal__row">
          {line.split('').map((ch, idx) => (
            <span key={idx} className={`gulaal__ch${ch === ' ' ? ' is-space' : ''}`}>
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </div>
      ))}
      {tagline && <p className="seq__tagline">{tagline}</p>}
    </div>
  );
}

export default function Home() {
  const wrapRef = useRef(null);
  const stageRef = useRef(null);
  const [{ activeIdx, crumple }, setPaperState] = useState({ activeIdx: 0, crumple: 0.92 });

  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    if (!wrap || !stage || rm) return;

    const normalizer = ScrollTrigger.normalizeScroll(true);
    const proxy = { idx: 0, crumple: 0.92 };
    const syncPaper = () => {
      const nextIdx = Math.max(0, Math.min(BEATS.length - 1, Math.round(proxy.idx)));
      const nextCrumple = Math.round(proxy.crumple * 1000) / 1000;
      setPaperState((prev) =>
        prev.activeIdx === nextIdx && Math.abs(prev.crumple - nextCrumple) < 0.002
          ? prev
          : { activeIdx: nextIdx, crumple: nextCrumple }
      );
    };

    const ctx = gsap.context(() => {
      const dot = stage.querySelector('.seq__dot');
      const scrollCue = stage.querySelector('.seq__cue');
      const header = stage.querySelector('.seq__head');
      const mascotWrap = stage.querySelector('.seq__mascot-stage');
      const mascotShadow = stage.querySelector('.seq__ground-shadow');
      const curtains = gsap.utils.toArray('.seq__curtain');
      const contents = gsap.utils.toArray('.seq__content');
      const tagBars = gsap.utils.toArray('.seq__tagbar');

      gsap.set(stage, { backgroundColor: '#fbfbfe' });
      gsap.set(header, { opacity: 0, y: -8 });
      gsap.set(mascotWrap, { opacity: 0, scale: 0.72 });
      gsap.set(mascotShadow, { opacity: 0, scaleX: 0.3 });
      gsap.set(curtains, { y: '105vh', opacity: 0 });
      gsap.set(tagBars, { opacity: 0, y: 12 });

      contents.forEach((c) => {
        const chars = c.querySelectorAll('.gulaal__ch');
        const note = c.querySelector('.seq__note');
        const tagline = c.querySelector('.seq__tagline');
        gsap.set(chars, { opacity: 0, scale: 0.76, filter: 'blur(6px)' });
        gsap.set(note, { opacity: 0, y: 8 });
        if (tagline) gsap.set(tagline, { opacity: 0, y: 10 });
      });

      const tl = gsap.timeline({
        onUpdate: syncPaper,
        scrollTrigger: {
          trigger: wrap,
          start: 'top top',
          end: '+=780%',
          pin: stage,
          scrub: 1.5,
          anticipatePin: 1,
        },
      });

      // --- BEAT 0: Dot sweeps left -> right, reveals PORTFOLIO on right + unfolds PaperCrumple mascot on left ---
      const c0 = contents[0];
      const c0Chars = c0.querySelectorAll('.gulaal__ch');
      const c0Note = c0.querySelector('.seq__note');

      tl.to(scrollCue, { opacity: 0, y: -10, duration: 0.2 }, 0)
        .to(dot, { x: '-36vw', scale: 1.35, duration: 0.24, ease: 'power2.inOut' }, 0)
        .to(dot, { x: '36vw', scale: 0.9, duration: 0.62, ease: 'none' }, 0.24)
        .to(dot, { opacity: 0, scale: 0, duration: 0.16 }, 0.86)
        .to(
          c0Chars,
          { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.44, stagger: 0.045, ease: 'power2.out' },
          0.28
        )
        .to(mascotWrap, { opacity: 1, scale: 1, duration: 0.3, ease: 'power2.out' }, 0.54)
        .to(proxy, { crumple: 0, duration: 0.52, ease: 'power2.out' }, 0.56)
        .to(mascotShadow, { opacity: 1, scaleX: 1, duration: 0.3, ease: 'power2.out' }, 0.82)
        .to([header, c0Note], { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, 0.84)
        .to(curtains[0], { y: '74vh', opacity: 1, duration: 0.42, ease: 'power2.out' }, 0.84)
        .to(tagBars[0], { opacity: 1, y: 0, duration: 0.26 }, 0.96)
        .to({}, { duration: 0.45 });

      // --- BEATS 1..7: Mascot 3D paper-crumples (0 -> 0.96), swaps beat, unfolds (0.96 -> 0) ---
      for (let i = 1; i < BEATS.length; i++) {
        const prevC = contents[i - 1];
        const currC = contents[i];
        const prevCurtain = curtains[i - 1];
        const nextCurtain = curtains[i];

        const prevChars = prevC.querySelectorAll('.gulaal__ch');
        const prevNote = prevC.querySelector('.seq__note');
        const prevTagline = prevC.querySelector('.seq__tagline');
        const currChars = currC.querySelectorAll('.gulaal__ch');
        const currNote = currC.querySelector('.seq__note');
        const currTagline = currC.querySelector('.seq__tagline');

        tl.to(tagBars[i - 1], { opacity: 0, y: 8, duration: 0.16 })
          .to(prevNote, { opacity: 0, duration: 0.16 }, '<')
          .to(prevTagline, { opacity: 0, y: -6, duration: 0.16 }, '<')
          .to(mascotShadow, { opacity: 0.25, scaleX: 0.45, duration: 0.28, ease: 'power2.in' }, '<')
          .to(proxy, { crumple: 0.96, duration: 0.36, ease: 'power2.in' }, '<')
          .to(
            prevChars,
            { opacity: 0, scale: 0.82, filter: 'blur(6px)', duration: 0.32, stagger: 0.012, ease: 'power2.in' },
            '<'
          )
          .to(prevCurtain, { y: '58vh', opacity: 0, duration: 0.34, ease: 'power2.inOut' }, '<')
          .to(proxy, { idx: i, duration: 0.02, ease: 'none' })
          .to(
            stage,
            { backgroundColor: BEATS[i].theme === 'blue' ? '#27348b' : '#fbfbfe', duration: 0.4, ease: 'power2.inOut' },
            '<0.02'
          )
          .to(header, { color: BEATS[i].theme === 'blue' ? '#fbfbfe' : '#27348b', duration: 0.2 }, '<0.06')
          .to([currNote, tagBars[i]], { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }, '<')
          .fromTo(
            nextCurtain,
            { y: '86vh', opacity: 0 },
            { y: '74vh', opacity: 1, duration: 0.36, ease: 'power2.out' },
            '<'
          )
          .to(
            currChars,
            { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.4, stagger: 0.022, ease: 'power2.out' },
            '<0.08'
          )
          .to(currTagline, { opacity: 0.9, y: 0, duration: 0.3, ease: 'power2.out' }, '<0.12')
          .to(proxy, { crumple: 0, duration: 0.48, ease: 'power2.out' }, '<0.04')
          .to(mascotShadow, { opacity: 1, scaleX: 1, duration: 0.3, ease: 'power2.out' }, '<0.14')
          .to({}, { duration: 0.45 });
      }
    }, wrap);

    return () => {
      normalizer?.kill();
      ctx.revert();
    };
  }, []);

  return (
    <main id="view-home">
      <section className="seq-wrap" ref={wrapRef} aria-label="Interactive story hero">
        <div className="seq-stage" ref={stageRef}>
          <div className="seq__dot" aria-hidden="true" />
          <div className="seq__cue" aria-hidden="true">
            <span>SCROLL TO EXPLORE</span>
            <i>↓</i>
          </div>

          <header className="seq__head">
            <span className="seq__rule" aria-hidden="true" />
            <span className="seq__sig">Atharva Pathak</span>
            <span className="seq__rule" aria-hidden="true" />
          </header>

          {BEATS.slice(1).map((b, i) => {
            const fill = b.theme === 'blue' ? '#27348b' : '#fbfbfe';
            return (
              <div
                key={`curtain-${b.id}`}
                className="seq__curtain"
                style={{ zIndex: 2 + i }}
                aria-hidden="true"
              >
                <TornEdge theme={b.theme} />
                <div className="seq__curtain-fill" style={{ background: fill }} />
              </div>
            );
          })}
          <div className="seq__curtain" style={{ zIndex: 10 }} aria-hidden="true">
            <TornEdge theme="light" />
            <div className="seq__curtain-fill" style={{ background: '#fbfbfe' }} />
          </div>

          {BEATS.map((b, i) => (
            <article
              key={b.id}
              className={`seq__content ${b.theme === 'blue' ? 'is-blue' : 'is-light'}`}
              style={{ zIndex: 16 + i }}
            >
              <span className="seq__note">{b.note}</span>
              <RightWord lines={b.lines} word={b.word} tagline={b.tagline} />
            </article>
          ))}

          {/* Larger 3D PaperCrumple Mascot Stage positioned on Left */}
          <div className="seq__mascot-stage" aria-hidden="true">
            <div className="seq__ground-shadow" />
            <PaperCrumple
              srcs={MASCOT_SRCS}
              activeIndex={activeIdx}
              crumpleProgress={crumple}
              alt={BEATS[activeIdx].word}
              width={380}
              height={450}
              sceneHeight={480}
              imageFit="contain"
              foldCount={6}
              foldSharpness={0.65}
              wrinkleDepth={0.75}
              paperColor="#f4f0e8"
              paperTexture={0.08}
              lightIntensity={1.65}
              shadow
              shadowOpacity={0.1}
              draggable={false}
            />
          </div>

          {BEATS.map((b) => (
            <div
              key={`tags-${b.id}`}
              className={`seq__tagbar ${b.theme === 'blue' ? 'on-light' : 'on-blue'}`}
              style={{ zIndex: 40 }}
            >
              <i className="seq__tag-dot" aria-hidden="true">•</i>
              {b.tags.map((t, idx) => (
                <span key={t}>
                  {idx > 0 && <b className="seq__tag-sep" aria-hidden="true">|</b>}
                  <span>{t}</span>
                </span>
              ))}
              <i className="seq__tag-dot" aria-hidden="true">•</i>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
