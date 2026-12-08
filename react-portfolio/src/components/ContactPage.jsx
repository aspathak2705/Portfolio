import { useEffect, useRef, useState } from 'react';
import { CONTACT } from '../data.js';
import { rm } from '../lib.js';
import Heading from './Heading.jsx';
import Icon from './Icon.jsx';
import Magnet from './Magnet.jsx';
import ShinyText from './ShinyText.jsx';

const TOPICS = ['AI Systems', 'Hiring', 'Collab', 'Chai Chat'];
const START_YAW = -6;
const START_PITCH = 4;

export default function ContactPage() {
  const [opened, setOpened] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const stageRef = useRef(null);
  const envRef = useRef(null);
  const shadowRef = useRef(null);
  const dragTravelRef = useRef(0);

  // ModelViewer-inspired 3D physics on the envelope cover: rise intro, float, hoverTilt, dragRotate + momentum, double-click reset
  useEffect(() => {
    const stage = stageRef.current;
    const env = envRef.current;
    const shadow = shadowRef.current;
    if (!stage || !env) return;

    if (opened || rm) {
      env.style.transform = '';
      env.style.opacity = '1';
      if (shadow) shadow.style.transform = '';
      return;
    }

    const m = {
      yaw: START_YAW,
      pitch: START_PITCH,
      yawVel: 0,
      pitchVel: 0,
      tiltX: 0,
      tiltY: 0,
      tiltGoalX: 0,
      tiltGoalY: 0,
      dragging: false,
      pointerId: -1,
      lastX: 0,
      lastY: 0,
      lastT: 0,
      travel: 0,
      intro: 0,
      clock: 0,
      reset: false,
    };

    let raf = 0;
    let prev = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      m.clock += dt;

      if (m.intro < 1) m.intro = Math.min(1, m.intro + dt / 1.1);
      const eased = 1 - Math.pow(1 - m.intro, 3);

      if (m.reset) {
        const k = 1 - Math.exp(-dt * 7);
        m.yaw += (START_YAW - m.yaw) * k;
        m.pitch += (START_PITCH - m.pitch) * k;
        if (Math.abs(START_YAW - m.yaw) < 0.05 && Math.abs(START_PITCH - m.pitch) < 0.05) m.reset = false;
      } else if (!m.dragging) {
        const decay = Math.exp(-dt * 4.5);
        m.yaw += m.yawVel * dt;
        m.pitch = Math.max(-28, Math.min(28, m.pitch + m.pitchVel * dt));
        m.yawVel *= decay;
        m.pitchVel *= decay;
      }

      const tk = 1 - Math.exp(-dt * 6);
      m.tiltX += (m.tiltGoalX - m.tiltX) * tk;
      m.tiltY += (m.tiltGoalY - m.tiltY) * tk;

      const riseY = (1 - eased) * 28;
      const grow = 0.9 + 0.1 * eased;
      const bobY = Math.sin(m.clock * 1.4) * 7;

      env.style.opacity = String(eased);
      env.style.transform =
        `translate3d(0, ${(riseY + bobY).toFixed(2)}px, 0) ` +
        `scale(${grow.toFixed(4)}) ` +
        `rotateX(${(m.pitch + m.tiltX).toFixed(2)}deg) ` +
        `rotateY(${(m.yaw + m.tiltY).toFixed(2)}deg)`;

      if (shadow) {
        const sScale = 1 - bobY * 0.008;
        shadow.style.transform = `scale(${sScale.toFixed(3)}, 1)`;
        shadow.style.opacity = String((0.35 - bobY * 0.01).toFixed(3));
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      m.dragging = true;
      m.pointerId = e.pointerId;
      m.lastX = e.clientX;
      m.lastY = e.clientY;
      m.lastT = e.timeStamp;
      m.yawVel = 0;
      m.pitchVel = 0;
      m.travel = 0;
      m.reset = false;
      dragTravelRef.current = 0;
    };

    const onMove = (e) => {
      const r = stage.getBoundingClientRect();
      if (e.pointerType === 'mouse' || e.pointerType === 'pen') {
        const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
        const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
        m.tiltGoalX = -ny * 7;
        m.tiltGoalY = nx * 9;
      }
      if (!m.dragging || e.pointerId !== m.pointerId) return;
      const dx = e.clientX - m.lastX;
      const dy = e.clientY - m.lastY;
      const elapsed = Math.max((e.timeStamp - m.lastT) / 1000, 1 / 240);
      m.lastX = e.clientX;
      m.lastY = e.clientY;
      m.lastT = e.timeStamp;
      m.travel += Math.hypot(dx, dy);
      dragTravelRef.current = m.travel;
      if (m.travel > 6 && !stage.hasPointerCapture?.(e.pointerId)) {
        stage.setPointerCapture?.(e.pointerId);
      }
      m.yaw = Math.max(-42, Math.min(42, m.yaw + dx * 0.25));
      m.pitch = Math.max(-28, Math.min(28, m.pitch - dy * 0.22));
      m.yawVel = m.yawVel * 0.4 + ((dx * 0.25) / elapsed) * 0.6;
      m.pitchVel = m.pitchVel * 0.4 + ((-dy * 0.22) / elapsed) * 0.6;
    };

    const onUp = (e) => {
      if (!m.dragging || e.pointerId !== m.pointerId) return;
      if (e.timeStamp - m.lastT > 80) {
        m.yawVel = 0;
        m.pitchVel = 0;
      }
      m.dragging = false;
      if (stage.hasPointerCapture?.(e.pointerId)) stage.releasePointerCapture(e.pointerId);
    };

    const onLeave = () => {
      m.tiltGoalX = 0;
      m.tiltGoalY = 0;
    };

    const onDblClick = () => {
      m.reset = true;
      m.yawVel = 0;
      m.pitchVel = 0;
    };

    stage.addEventListener('pointerdown', onDown);
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerup', onUp);
    stage.addEventListener('pointercancel', onUp);
    stage.addEventListener('pointerleave', onLeave);
    stage.addEventListener('dblclick', onDblClick);

    return () => {
      cancelAnimationFrame(raf);
      stage.removeEventListener('pointerdown', onDown);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerup', onUp);
      stage.removeEventListener('pointercancel', onUp);
      stage.removeEventListener('pointerleave', onLeave);
      stage.removeEventListener('dblclick', onDblClick);
    };
  }, [opened]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subj = `[${topic}] Message from ${name || 'Portfolio Visitor'}`;
    const body = `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <main id="view-contact">
      <div className="page graph">
        <div className="page-in ct">
          <p className="eyebrow">Contact</p>
          <Heading parts={[{ t: "Let's" }, { t: 'connect', em: true }]} />

          <div className="ct-grid">
            {/* Left: 3D Floating + Draggable + Hover-Tilting Envelope -> pulls out Postcard Form */}
            <section className={`env-stage${opened ? ' is-open' : ''}`} ref={stageRef} aria-label="Airmail postcard">
              <div className={`env${opened ? ' is-open' : ''}`} ref={envRef}>
                {/* Inner Postcard Form (tucked inside until clicked, then slides out!) */}
                <div className={`postcard${sent ? ' is-sent' : ''}`}>
                  <div className="postcard__inner">
                    <div className="postcard__head">
                      <div>
                        <span className="postcard__air">AIR MAIL · PAR AVION</span>
                        <p className="postcard__to">TO: <b>Atharva Pathak</b> · Mumbai, IN</p>
                      </div>
                      <button
                        type="button"
                        className="postcard__close"
                        aria-label="Tuck postcard back into envelope"
                        onClick={() => setOpened(false)}
                      >
                        ×
                      </button>
                    </div>

                    {sent && (
                      <div className="postcard__seal" role="status">
                        <span>DISPATCHED ✓</span>
                      </div>
                    )}

                    <form className="postcard__form" onSubmit={handleSubmit}>
                      <div className="postcard__row">
                        <label>
                          <span>FROM (NAME)</span>
                          <input type="text" required placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
                        </label>
                        <label>
                          <span>RETURN ADDRESS (EMAIL)</span>
                          <input type="email" required placeholder="you@domain.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                        </label>
                      </div>

                      <div className="postcard__topics">
                        <span>SUBJECT</span>
                        <div className="postcard__chips" role="group" aria-label="Topic">
                          {TOPICS.map((t) => (
                            <button key={t} type="button" className={topic === t ? 'on' : undefined} onClick={() => setTopic(t)}>
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>

                      <label className="postcard__msg">
                        <span>MESSAGE</span>
                        <textarea rows="4" required placeholder="Write your note on the postcard..." value={message} onChange={(e) => setMessage(e.target.value)} />
                      </label>

                      <div className="postcard__actions">
                        <Magnet padding={40} magnetStrength={3}>
                          <button type="submit" className="postcard__send">
                            <ShinyText text={sent ? 'Send Another' : 'Send Dispatch'} color="#ece6dc" shineColor="#fcbf0c" speed={2.2} delay={1} />
                          </button>
                        </Magnet>
                        {sent && (
                          <button type="button" className="postcard__reset" onClick={() => { setSent(false); setMessage(''); }}>
                            Clear stamp
                          </button>
                        )}
                      </div>
                    </form>
                  </div>
                </div>

                {/* Clickable Front Cover */}
                <button
                  type="button"
                  className="env__cover"
                  aria-expanded={opened}
                  onClick={() => {
                    if (dragTravelRef.current < 10) setOpened(true);
                  }}
                >
                  <div className="env__cover-in">
                    <div className="postcard__head">
                      <div>
                        <span className="postcard__air">AIR MAIL · PAR AVION</span>
                        <p className="postcard__to">TO: <b>Atharva Pathak</b> · Mumbai, IN</p>
                      </div>

                      <div className="postcard__postal" aria-hidden="true">
                        <svg className="postcard__postmark" viewBox="0 0 100 100">
                          <circle cx="50" cy="50" r="42" fill="none" stroke="#1d1114" strokeWidth="2" strokeDasharray="4 3" />
                          <circle cx="50" cy="50" r="30" fill="none" stroke="#1d1114" strokeWidth="1.5" />
                          <text x="50" y="34" textAnchor="middle" fontFamily="Space Mono,monospace" fontSize="9" fontWeight="700" fill="#1d1114">MUMBAI · IN</text>
                          <text x="50" y="54" textAnchor="middle" fontFamily="Anton,sans-serif" fontSize="13" fill="#d92d3f">400001</text>
                          <text x="50" y="70" textAnchor="middle" fontFamily="Space Mono,monospace" fontSize="8" fill="#1d1114">DESI × TECH</text>
                        </svg>
                        <div className="postcard__stamp">
                          <img src="/assets/avatar.jpg" alt="" />
                          <svg className="postcard__lotus" viewBox="0 0 40 24">
                            <path d="M20 2 C23 9 25 14 20 20 C15 14 17 9 20 2Z" fill="#e8368f" stroke="#1d1114" strokeWidth="1.2" />
                            <path d="M20 20 C13 18 9 12 10 6 C14 9 17 13 20 20Z" fill="#fcbf0c" stroke="#1d1114" strokeWidth="1.2" />
                            <path d="M20 20 C27 18 31 12 30 6 C26 9 23 13 20 20Z" fill="#fcbf0c" stroke="#1d1114" strokeWidth="1.2" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    <div className="env__mid">
                      <span className="env__cta">CLICK TO OPEN POSTCARD ↗</span>
                      <small>Drag to rotate · Double-click to reset</small>
                    </div>
                  </div>
                </button>
              </div>
              {!opened && <div className="env-shadow" ref={shadowRef} aria-hidden="true" />}
            </section>

            {/* Right: Quick-action cards + live availability */}
            <aside className="ct-side" aria-label="Direct contact channels">
              <div className="ct-status">
                <i aria-hidden="true" />
                <span>Available for work · Mumbai / Remote</span>
              </div>

              <button type="button" className="ct-card ct-card--email" onClick={copyEmail}>
                <div className="ct-card__top">
                  <span>DIRECT EMAIL</span>
                  <em>{copied ? 'COPIED ✓' : 'CLICK TO COPY'}</em>
                </div>
                <b>{CONTACT.email}</b>
              </button>

              <div className="ct-links">
                <a className="ct-pill ct-pill--blue" href={CONTACT.linkedin} target="_blank" rel="noreferrer">
                  <Icon name="LinkedIn" />
                  <span>LinkedIn</span>
                </a>
                <a className="ct-pill ct-pill--ink" href={CONTACT.github} target="_blank" rel="noreferrer">
                  <Icon name="GitHub" />
                  <span>GitHub</span>
                </a>
                <a className="ct-pill ct-pill--cream" href={`tel:${CONTACT.phone.replace(/\s+/g, '')}`}>
                  <span>Phone</span>
                  <small>{CONTACT.phone}</small>
                </a>
                <a className="ct-pill ct-pill--pink" href={CONTACT.resume} target="_blank" rel="noreferrer">
                  <span>Resume</span>
                  <small>PDF ↗</small>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </main>
  );
}
