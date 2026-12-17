import { useEffect, useRef, useState } from 'react';
import { SOUNDTRACK } from '../data.js';

const fmt = (sec) => {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
};

export default function TurntablePlayer() {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [status, setStatus] = useState('STANDBY');
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(180);
  const [vol, setVol] = useState(0.7);
  const [useSynth, setUseSynth] = useState(false);
  const [drag, setDrag] = useState(null); // { idx, x, y, over }

  const audioRef = useRef(null);
  const ctxRef = useRef(null);
  const gainRef = useRef(null);
  const synthTimerRef = useRef(null);
  const dropTimerRef = useRef(null);
  const deckRef = useRef(null);

  const track = SOUNDTRACK[idx];

  const stopSynth = () => {
    clearInterval(synthTimerRef.current);
    synthTimerRef.current = null;
  };

  const startSynth = (notes, volume) => {
    stopSynth();
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!ctxRef.current) {
      ctxRef.current = new AC();
      gainRef.current = ctxRef.current.createGain();
      gainRef.current.connect(ctxRef.current.destination);
    }
    if (ctxRef.current.state === 'suspended') ctxRef.current.resume();
    gainRef.current.gain.value = volume * 0.16;

    let step = 0;
    const playNote = () => {
      const ctx = ctxRef.current;
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = notes[step % notes.length];
      env.gain.setValueAtTime(0.001, ctx.currentTime);
      env.gain.exponentialRampToValueAtTime(0.45, ctx.currentTime + 0.08);
      env.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.9);
      osc.connect(env);
      env.connect(gainRef.current);
      osc.start();
      osc.stop(ctx.currentTime + 0.95);
      step += 1;
    };

    playNote();
    synthTimerRef.current = setInterval(() => {
      playNote();
      setTime((t) => (t + 1 >= dur ? 0 : t + 1));
    }, 900);
  };

  useEffect(() => {
    clearTimeout(dropTimerRef.current);
    const audio = audioRef.current;
    if (!playing) {
      setStatus('STANDBY');
      audio?.pause();
      stopSynth();
      return;
    }

    setStatus('DROPPING NEEDLE');
    dropTimerRef.current = setTimeout(() => setStatus(`SPINNING · #0${idx + 1}`), 420);

    if (track.spotifyId) {
      stopSynth();
      audio?.pause();
    } else if (useSynth) {
      startSynth(track.notes, vol);
    } else if (audio) {
      audio.volume = vol;
      audio.play().catch(() => {
        setUseSynth(true);
        startSynth(track.notes, vol);
      });
    }

    return () => {
      clearTimeout(dropTimerRef.current);
      stopSynth();
    };
  }, [playing, idx, useSynth]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = vol;
    if (gainRef.current) gainRef.current.gain.value = vol * 0.16;
  }, [vol]);

  useEffect(() => () => {
    stopSynth();
    ctxRef.current?.close?.();
  }, []);

  const loadAndPlay = (nextIdx) => {
    setIdx(nextIdx);
    setTime(0);
    setUseSynth(false);
    setPlaying(true);
  };

  const stepTrack = (dir) => {
    loadAndPlay((idx + dir + SOUNDTRACK.length) % SOUNDTRACK.length);
  };

  const handleSeek = (e) => {
    const next = Number(e.target.value);
    setTime(next);
    if (audioRef.current && !useSynth) audioRef.current.currentTime = next;
  };

  // Real drag-and-drop from CD collection onto Turntable deck
  const startDrag = (e, i) => {
    if (e.button > 0) return;
    e.preventDefault();
    const startX = e.clientX;
    const startY = e.clientY;
    let moved = 0;

    const isOverDeck = (cx, cy) => {
      const r = deckRef.current?.getBoundingClientRect();
      if (!r) return false;
      return cx >= r.left - 20 && cx <= r.right + 20 && cy >= r.top - 20 && cy <= r.bottom + 20;
    };

    setDrag({ idx: i, x: startX, y: startY, over: isOverDeck(startX, startY) });

    const onMove = (ev) => {
      moved = Math.max(moved, Math.hypot(ev.clientX - startX, ev.clientY - startY));
      setDrag({ idx: i, x: ev.clientX, y: ev.clientY, over: isOverDeck(ev.clientX, ev.clientY) });
    };

    const onUp = (ev) => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      const droppedOnDeck = isOverDeck(ev.clientX, ev.clientY);
      setDrag(null);
      if (droppedOnDeck || moved < 6) {
        loadAndPlay(i);
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  return (
    <section className={`turntable${playing ? ' is-playing' : ''}${drag?.over ? ' is-drop-ready' : ''}`} aria-label="My Soundtrack Turntable">
      <audio
        ref={audioRef}
        src={track.src}
        onLoadedMetadata={(e) => setDur(e.currentTarget.duration || 180)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onEnded={() => stepTrack(1)}
        onError={() => {
          setUseSynth(true);
          setDur(180);
        }}
      />

      {drag && (
        <div
          className={`tt__drag-disc${drag.over ? ' is-over' : ''}`}
          style={{ left: drag.x, top: drag.y }}
          aria-hidden="true"
        >
          <span className="tt__vinyl-grooves" />
          <span className="tt__vinyl-label">
            <img src={SOUNDTRACK[drag.idx].cover} alt="" draggable={false} />
          </span>
          <i className="tt__vinyl-hole" />
        </div>
      )}

      <div className="tt__head">
        <div>
          <small className="tt__sub">on heavy rotation while building</small>
          <span className="tt__eyebrow">MY SOUNDTRACK</span>
        </div>
        <span className="tt__status"><i aria-hidden="true" />{status}</span>
      </div>

      <div className="tt__main">
        {/* Left: Real Turntable drop target */}
        <div className="tt__deck" ref={deckRef}>
          <div className="tt__photo-wrap">
            <img className="tt__photo" src="/assets/turntable.png" alt="Vintage wooden turntable" draggable={false} />
            <div className="tt__sheen" aria-hidden="true" />
            <div className="tt__drop-ring" aria-hidden="true" />
            <div className="tt__label-disc" aria-hidden="true">
              <img src={track.cover} alt="" draggable={false} />
              <i className="tt__spindle" />
            </div>
          </div>
        </div>

        {/* Right: Sleek Now Playing card + draggable CD Collection */}
        <div className="tt__right">
          <div className="tt__panel">
            <div className="tt__now">
              <img className="tt__cover" src={track.cover} alt={track.title} />
              <div>
                <span className="tt__idx">TRACK 0{idx + 1}</span>
                <h4>{track.title}</h4>
                <small>{track.artist}</small>
              </div>
            </div>

            <div className="tt__bar">
              <div className="tt__btns">
                <button type="button" className="tt__btn" aria-label="Previous track" onClick={() => stepTrack(-1)}>⏮</button>
                <button
                  type="button"
                  className="tt__btn tt__btn--play"
                  aria-label={playing ? 'Pause' : 'Play'}
                  onClick={() => setPlaying((p) => !p)}
                >
                  {playing ? '❚❚' : '▶'}
                </button>
                <button type="button" className="tt__btn" aria-label="Next track" onClick={() => stepTrack(1)}>⏭</button>
              </div>

              <span className="tt__t">{fmt(time)}</span>
              <input
                className="tt__range"
                type="range"
                min="0"
                max={dur || 180}
                value={Math.min(time, dur || 180)}
                aria-label="Seek track"
                onChange={handleSeek}
              />
              <span className="tt__t">{fmt(dur)}</span>

              <label className="tt__vol" title="Volume">
                <span aria-hidden="true">🔊</span>
                <input type="range" min="0" max="1" step="0.05" value={vol} aria-label="Volume" onChange={(e) => setVol(Number(e.target.value))} />
              </label>
            </div>

            {playing && track.spotifyId && (
              <iframe
                key={track.spotifyId}
                title={`Spotify player: ${track.title}`}
                src={`https://open.spotify.com/embed/track/${track.spotifyId}?utm_source=generator`}
                width="100%"
                height="80"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                style={{ borderRadius: 10, marginTop: 10, border: '2px solid #1d1114' }}
              />
            )}
          </div>

          <div className="tt__shelf">
            <div className="tt__shelf-head">
              <span>VINYL &amp; CD COLLECTION · {SOUNDTRACK.length} DISCS</span>
              <small>Drag a disc onto the turntable to play</small>
            </div>
            <div className="tt__cds" role="group" aria-label="CD Collection">
              {SOUNDTRACK.map((s, i) => (
                <div
                  key={s.id}
                  className={`tt__cd${i === idx ? ' on' : ''}${drag?.idx === i ? ' is-grabbed' : ''}`}
                  onPointerDown={(e) => startDrag(e, i)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Drag or play ${s.title}`}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); loadAndPlay(i); } }}
                >
                  <span className="tt__disc tt__disc--real">
                    <span className="tt__vinyl-grooves" />
                    <span className="tt__vinyl-label">
                      <img src={s.cover} alt="" draggable={false} />
                    </span>
                    <i className="tt__vinyl-hole" />
                  </span>
                  <b>{s.title}</b>
                  <small>{s.artist}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
