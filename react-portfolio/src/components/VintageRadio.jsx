import { useEffect, useRef, useState } from 'react';
import { RADIO_STATIONS } from '../data.js';

export default function VintageRadio() {
  const [on, setOn] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [idx, setIdx] = useState(0);
  const hostRef = useRef(null);
  const ctrlRef = useRef(null);
  const station = RADIO_STATIONS[idx];
  const needleLeft = `${16 + idx * 34}%`;

  // Wire Spotify Embed IFrame API so Play/Pause button controls the player when tuned in
  useEffect(() => {
    if (!on) {
      ctrlRef.current = null;
      setPlaying(false);
      return;
    }

    let cancelled = false;
    const uri = `spotify:playlist:${station.spotifyId}`;

    const mountController = (IFrameAPI) => {
      if (cancelled || !hostRef.current) return;
      hostRef.current.innerHTML = '';
      const el = document.createElement('div');
      hostRef.current.appendChild(el);
      IFrameAPI.createController(
        el,
        { uri, width: '100%', height: 352 },
        (controller) => {
          if (cancelled) return;
          ctrlRef.current = controller;
          controller.addListener('playback_update', (e) => {
            setPlaying(!e.data.isPaused);
          });
        }
      );
    };

    if (window.SpotifyIframeApi) {
      mountController(window.SpotifyIframeApi);
    } else {
      const prevReady = window.onSpotifyIframeApiReady;
      window.onSpotifyIframeApiReady = (IFrameAPI) => {
        window.SpotifyIframeApi = IFrameAPI;
        prevReady?.(IFrameAPI);
        mountController(IFrameAPI);
      };
      if (!document.querySelector('script[src="https://open.spotify.com/embed/iframe-api/v1"]')) {
        const s = document.createElement('script');
        s.src = 'https://open.spotify.com/embed/iframe-api/v1';
        s.async = true;
        document.body.appendChild(s);
      }
    }

    return () => {
      cancelled = true;
    };
  }, [on, station.spotifyId]);

  const handlePlayToggle = () => {
    if (!on) {
      setOn(true);
      return;
    }
    ctrlRef.current?.togglePlay?.();
  };

  const stepStation = (dir) => {
    setIdx((prev) => (prev + dir + RADIO_STATIONS.length) % RADIO_STATIONS.length);
    setOn(true);
  };

  return (
    <section className={`radio${on ? ' is-on' : ''}`} aria-label="Vintage Spotify Radio">
      <div className="radio__antenna" aria-hidden="true" />
      <div className="radio__top">
        <div className="radio__brand">
          <span className="radio__led" aria-hidden="true" />
          <b>DESI × FM</b>
          <small>{on ? `${playing ? 'PLAYING' : 'ON AIR'} · ${station.freq} MHz` : 'STANDBY'}</small>
        </div>
        <button
          type="button"
          className="radio__power"
          aria-pressed={on}
          onClick={() => setOn((v) => !v)}
        >
          {on ? 'POWER OFF' : 'TUNE IN ▶'}
        </button>
      </div>

      <div className="radio__dial">
        <div className="radio__scale" aria-hidden="true">
          <span>88</span><span>92</span><span>98</span><span>104</span><span>108</span>
          <i className="radio__needle" style={{ left: needleLeft }} />
        </div>
        {on ? (
          <>
            <div ref={hostRef} className="radio__embed" />
            <small className="radio__hint">Use ▶ below or inside player (Spotify login = full tracks)</small>
          </>
        ) : (
          <button type="button" className="radio__prompt" onClick={() => setOn(true)}>
            <span>Press <b>TUNE IN ▶</b> to spin {station.label}</span>
          </button>
        )}
      </div>

      <div className="radio__bottom">
        <div className="radio__grille" aria-hidden="true">
          <span /><span /><span /><span /><span /><span />
        </div>
        <div className="radio__presets" role="group" aria-label="Radio stations">
          {RADIO_STATIONS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              className={i === idx ? 'on' : undefined}
              onClick={() => { setIdx(i); setOn(true); }}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="radio__controls" role="group" aria-label="Playback controls">
          <button
            type="button"
            className="radio__ctrl radio__ctrl--play"
            aria-label={playing ? 'Pause' : 'Play'}
            onClick={handlePlayToggle}
          >
            {playing ? '❚❚' : '▶'}
          </button>
          <button
            type="button"
            className="radio__knob"
            aria-label="Cycle station"
            title="Cycle station"
            style={{ transform: `rotate(${idx * 45}deg)` }}
            onClick={() => stepStation(1)}
          />
        </div>
      </div>
    </section>
  );
}
