import { useEffect } from 'react';
import ScrambledText from './ScrambledText.jsx';
import ShinyText from './ShinyText.jsx';
import Magnet from './Magnet.jsx';
import { CONTACT } from '../data.js';

const Scr = ({ children }) => (
  <ScrambledText intro={false} clickBurst={false} radius={34} duration={0.6} speed={0.7} scrambleChars=".:">{children}</ScrambledText>
);

const LINKS = [['home', 'Home'], ['about', 'About'], ['work', 'Projects'], ['experience', 'Experience'], ['contact', 'Contact']];

export default function Nav({ view }) {
  useEffect(() => {
    let last = 0;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 140 && y > last + 3) document.body.classList.add('scrolled-down');
      else if (y < last - 3 || y <= 140) document.body.classList.remove('scrolled-down');
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="navwrap">
      <nav className="pill nav" id="mainnav" aria-label="Main">
        <span className="av" aria-hidden="true" />
        {LINKS.map(([v, label]) => (
          <a key={v} href={`#${v}`} className={view === v ? 'on' : undefined}>
            <Scr>{label}</Scr>
          </a>
        ))}
        <Magnet padding={50} magnetStrength={3}>
          <a href={CONTACT.resume} target="_blank" rel="noreferrer" className="resume" id="resume">
          <ShinyText text="Get Resume" color="#b5b5b5" shineColor="#ffffff" speed={2.2} delay={1.5} />
        </a>
        </Magnet>
      </nav>
      <div className="pill avail" id="avail"><span className="av" aria-hidden="true" /><ShinyText text="Available for work" color="#2b2326" shineColor="#18a957" speed={2.4} delay={1} />
        <i /></div>
    </div>
  );
}
