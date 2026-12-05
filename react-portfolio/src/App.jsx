import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger, rm } from './lib.js';
import Nav from './components/Nav.jsx';
import Cursor from './components/Cursor.jsx';
import Home from './components/Home.jsx';
import About from './components/About.jsx';
import Work from './components/Work.jsx';
import Experience from './components/Experience.jsx';
import Contact from './components/Contact.jsx';
import ClickSpark from './components/ClickSpark.jsx';

const VIEWS = ['home', 'about', 'work', 'experience'];
const ALIAS = { skills: 'experience', history: 'experience' };

function parseHash() {
  const h = (window.location.hash || '#home').slice(1);
  let v = h === 'contact' ? 'home' : ALIAS[h] || h;
  if (!VIEWS.includes(v)) v = 'home';
  return { h, v };
}

export default function App() {
  const [{ h, v }, setRoute] = useState(parseHash);
  const first = useRef(true);

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.body.dataset.view = v;
    const behavior = rm ? 'auto' : 'smooth';
    let t;
    if (h === 'contact') {
      t = setTimeout(() => document.getElementById('contact').scrollIntoView({ behavior }), first.current ? 600 : 60);
    } else if (h === 'skills' || h === 'history') {
      window.scrollTo(0, 0);
      t = setTimeout(() => document.getElementById('sec-' + h)?.scrollIntoView({ behavior }), 500);
    } else {
      window.scrollTo(0, 0);
    }
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 60);
    first.current = false;
    return () => { clearTimeout(t); clearTimeout(t2); };
  }, [h, v]);

  return (
    <ClickSpark sparkColor={['#fcbf0c', '#e8368f', '#d92d3f', '#8fb6ff', '#1d1114']} shape="line" sparkCount={10} sparkSize={16} sparkWidth={3} sparkRadius={38} duration={550} randomness={0.35}>
      <Cursor />
      <Nav view={v} />
      {v === 'home' && <Home />}
      {v === 'about' && <About />}
      {v === 'work' && <Work />}
      {v === 'experience' && <Experience />}
      <Contact />
    </ClickSpark>
  );
}
