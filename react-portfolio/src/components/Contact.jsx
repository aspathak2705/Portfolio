import { useEffect, useRef } from 'react';
import { gsap, rm } from '../lib.js';
import { CONTACT } from '../data.js';
import Dither from './Dither.jsx';

const CFG = [{ o: 0.65, v: 0.52 }, { o: 1.2, v: 0.42 }, { o: 1.64, v: 0.28 }];

export default function Contact() {
  const wrap = useRef(null), main = useRef(null), arrow = useRef(null);

  useEffect(() => {
    let tl = null;
    const copies = Array.from(wrap.current.querySelectorAll('.copy'));
    const kill = (t) => { if (t) { t.scrollTrigger && t.scrollTrigger.kill(); t.kill(); } };
    const build = () => {
      kill(tl);
      const h = main.current.offsetHeight;
      wrap.current.style.paddingTop = 1.75 * h + 'px';
      gsap.set(copies, { y: 0 });
      tl = gsap.to(copies, { y: (i) => -CFG[i].o * h, ease: 'none', scrollTrigger: { trigger: '#contact', start: 'top 85%', end: 'top 15%', scrub: 0.6 } });
    };
    let arrowTween;
    if (!rm) {
      const L = arrow.current.getTotalLength ? arrow.current.getTotalLength() : 80;
      gsap.set(arrow.current, { strokeDasharray: L, strokeDashoffset: L });
      arrowTween = gsap.to(arrow.current, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.out', scrollTrigger: { trigger: '#contact', start: 'top 70%' } });
    }
    window.addEventListener('resize', build);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
    build();
    return () => {
      window.removeEventListener('resize', build);
      kill(tl);
      kill(arrowTween);
    };
  }, []);

  return (
    <footer className="talk" id="contact">
      <div className="talk-dither" aria-hidden="true">
        <Dither
          ditherMode="halftone"
          waveColor="#4658c9"
          backgroundColor="#27348b"
          colorNum={3}
          pixelSize={3}
          waveSpeed={0.04}
          waveFrequency={2.4}
          waveAmplitude={0.35}
          contrast={1.15}
          mouseEffect="reveal"
          mouseRadius={0.35}
          mouseStrength={0.8}
          trail={0.6}
        />
      </div>
      <div className="talk-in">
        <div className="call">
          <svg viewBox="0 0 60 50" fill="none" stroke="#d9dcff" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path ref={arrow} id="arrowPath" d="M52 6C34 4 16 14 10 40M10 40l-2-14M10 40l12-8" />
          </svg>
          <span>(book a call)</span>
        </div>
        <div className="bigwrap" id="bigwrap" ref={wrap}>
          {CFG.map((c, i) => (
            <span key={i} className="big copy" aria-hidden="true" style={{ clipPath: `inset(0 0 ${(1 - c.v) * 100}% 0)`, zIndex: 3 - i }}>LET'S TALK</span>
          ))}
          <span className="big" id="bigmain" ref={main} aria-label="Let's talk">LET'S TALK</span>
        </div>
        <div className="foot">
          <div><h5>Email</h5><a className="em" id="mail" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div>
          <div><h5>Call today</h5><a className="em" id="phone" href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>{CONTACT.phone}</a></div>
          <div><h5>Pages</h5><a href="#work">Projects</a><a href="#home">Home</a><a href="#experience">Experience</a></div>
          <div><h5>More</h5><a href="#about">About</a><a href={`mailto:${CONTACT.email}`}>Book a call</a></div>
          <div><h5>Elsewhere</h5><a href={CONTACT.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={CONTACT.github} target="_blank" rel="noreferrer">GitHub</a><a href={CONTACT.resume} target="_blank" rel="noreferrer">Resume (PDF)</a></div>
        </div>
      </div>
    </footer>
  );
}
