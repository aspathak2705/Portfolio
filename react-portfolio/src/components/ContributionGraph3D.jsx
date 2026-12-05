import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// GitHub's contribution palette
const LEVEL_COLORS = ['#EBEDF0', '#9BE9A8', '#40C463', '#30A14E', '#216E39'];
const HOVER = new THREE.Color('#ffd33d');
const PICKED = new THREE.Color('#e8368f');
const fmtDate = (iso) =>
  new Date(iso + 'T00:00:00').toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });

export default function ContributionGraph3D({ days }) {
  const mount = useRef(null);
  const api = useRef(null);
  const [tip, setTip] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const el = mount.current;
    if (!el || !days?.length) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setClearColor(0x000000, 0); // transparent: the page shows through
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab';

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 500);
    // front-on, slightly raised: weeks run left to right like GitHub's own graph
    const dir = new THREE.Vector3(0.0, 0.8, 1).normalize();
    const lookAt = new THREE.Vector3(0, 4, 0);
    const home = new THREE.Vector3();
    let touched = false;

    scene.add(new THREE.AmbientLight(0xffffff, 0.9));
    const sun = new THREE.DirectionalLight(0xffffff, 1.35);
    sun.position.set(20, 45, 35);
    scene.add(sun);
    const fill = new THREE.DirectionalLight(0xffffff, 0.35);
    fill.position.set(-30, 20, 10);
    scene.add(fill);

    // days -> grid: columns are weeks (Sunday first), rows are weekdays
    const first = new Date(days[0].date + 'T00:00:00').getDay();
    const cells = days.map((d, i) => {
      const idx = i + first;
      return { ...d, week: Math.floor(idx / 7), dow: idx % 7 };
    });
    const weeks = cells[cells.length - 1].week + 1;
    const max = Math.max(1, ...cells.map((c) => c.count));
    const heightOf = (c) => (c.count === 0 ? 0.3 : 1 + Math.pow(c.count / max, 0.5) * 12);

    const geo = new THREE.BoxGeometry(0.84, 1, 0.84);
    const mat = new THREE.MeshStandardMaterial({ roughness: 0.6, metalness: 0 });
    const mesh = new THREE.InstancedMesh(geo, mat, cells.length);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const base = cells.map((c) => new THREE.Color(LEVEL_COLORS[c.level] ?? LEVEL_COLORS[0]));
    base.forEach((col, i) => mesh.setColorAt(i, col));
    scene.add(mesh);

    const offX = -(weeks - 1) / 2;
    const offZ = -3;
    const dummy = new THREE.Object3D();
    let growth = reduce ? 1 : 0;
    let hovered = -1;
    let picked = -1;
    let pop = 0;

    const place = () => {
      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        let h = heightOf(c) * Math.min(1, Math.max(0, growth * 1.6 - (c.week / weeks) * 0.6));
        let lift = 0;
        if (i === hovered) lift = 0.35;
        if (i === picked) lift = 0.6 + Math.sin(pop) * 0.15;
        h = Math.max(0.02, h) + lift;
        dummy.position.set(c.week + offX, h / 2, c.dow + offZ);
        dummy.scale.set(1, h, 1);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    };
    const paint = (i, color) => { mesh.setColorAt(i, color); mesh.instanceColor.needsUpdate = true; };

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.enableZoom = false; // keep the page wheel-scrollable
    controls.enablePan = false;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI / 2.05;
    controls.autoRotate = false; // stays still until you drag it
    controls.target.copy(lookAt);
    controls.addEventListener('start', () => { touched = true; });

    const ray = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const pick = (e) => {
      const r = renderer.domElement.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
      ray.setFromCamera(ndc, camera);
      const hit = ray.intersectObject(mesh)[0];
      return hit ? hit.instanceId : -1;
    };

    let down = null;
    const onDown = (e) => { down = { x: e.clientX, y: e.clientY }; renderer.domElement.style.cursor = 'grabbing'; };
    const onMove = (e) => {
      if (e.buttons) { setTip(null); return; }
      const id = pick(e);
      if (id !== hovered) {
        if (hovered >= 0 && hovered !== picked) paint(hovered, base[hovered]);
        hovered = id;
        if (id >= 0 && id !== picked) paint(id, HOVER);
      }
      renderer.domElement.style.cursor = id >= 0 ? 'pointer' : 'grab';
      if (id >= 0) {
        const r = el.getBoundingClientRect();
        setTip({ x: e.clientX - r.left, y: e.clientY - r.top, c: cells[id] });
      } else setTip(null);
    };
    const onUp = (e) => {
      renderer.domElement.style.cursor = hovered >= 0 ? 'pointer' : 'grab';
      if (!down) return;
      const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5;
      down = null;
      if (moved) return;
      const id = pick(e);
      if (picked >= 0 && picked !== id) paint(picked, base[picked]);
      picked = id;
      pop = 0;
      if (id >= 0) { paint(id, PICKED); setSelected(cells[id]); }
      else setSelected(null);
    };
    const onLeave = () => {
      if (hovered >= 0 && hovered !== picked) paint(hovered, base[hovered]);
      hovered = -1; setTip(null);
    };
    renderer.domElement.addEventListener('pointerdown', onDown);
    renderer.domElement.addEventListener('pointermove', onMove);
    renderer.domElement.addEventListener('pointerup', onUp);
    renderer.domElement.addEventListener('pointerleave', onLeave);

    const resize = () => {
      const w = Math.max(1, el.clientWidth), h = Math.max(1, el.clientHeight);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      // fit the whole year across the width
      const tan = Math.tan((camera.fov * Math.PI) / 360);
      const need = Math.max(((weeks + 2) / (2 * tan * camera.aspect)), (9 / tan) * 1.05, 40);
      home.copy(dir).multiplyScalar(need).add(lookAt);
      if (!touched) camera.position.copy(home);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    let raf = 0, visible = true, last = performance.now();
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (growth < 1) growth = Math.min(1, growth + dt / 1.6);
      if (picked >= 0) pop += dt * 5;
      place();
      controls.update();
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; });
    io.observe(el);

    api.current = {
      reset: () => { touched = false; camera.position.copy(home); controls.target.copy(lookAt); controls.update(); },
    };

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onDown);
      renderer.domElement.removeEventListener('pointermove', onMove);
      renderer.domElement.removeEventListener('pointerup', onUp);
      renderer.domElement.removeEventListener('pointerleave', onLeave);
      controls.dispose(); geo.dispose(); mat.dispose(); renderer.dispose();
      renderer.domElement.remove();
      api.current = null;
    };
  }, [days]);

  return (
    <div className="cg3d">
      <div className="cg3d__stage" ref={mount} role="img" aria-label="3D contribution graph. Drag to rotate, click a bar for details.">
        {tip && (
          <div className="cg3d__tip" style={{ left: tip.x, top: tip.y }}>
            <b>{tip.c.count}</b> contribution{tip.c.count === 1 ? '' : 's'}<span>{fmtDate(tip.c.date)}</span>
          </div>
        )}
        <div className="cg3d__tools">
          <button type="button" onClick={() => api.current?.reset()}>Reset view</button>
        </div>
        <span className="cg3d__hint">Drag to rotate · click a bar</span>
      </div>
      <div className="cg3d__legend">
        <span>Less</span>{LEVEL_COLORS.map((c) => <i key={c} style={{ background: c }} />)}<span>More</span>
        <p className="cg3d__sel">
          {selected
            ? <><b>{selected.count}</b> contribution{selected.count === 1 ? '' : 's'} on <b>{fmtDate(selected.date)}</b></>
            : 'Click any bar to see that day.'}
        </p>
      </div>
    </div>
  );
}
