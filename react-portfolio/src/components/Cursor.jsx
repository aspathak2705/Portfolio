import { useEffect, useRef } from 'react';
import { gsap } from '../lib.js';

export default function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    const qx = gsap.quickTo(ref.current, 'x', { duration: 0.18, ease: 'power3' });
    const qy = gsap.quickTo(ref.current, 'y', { duration: 0.18, ease: 'power3' });
    const move = (e) => { qx(e.clientX); qy(e.clientY); };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);
  return <div className="dot" id="dot" ref={ref} aria-hidden="true" />;
}
