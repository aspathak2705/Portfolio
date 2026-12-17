import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { rm } from '../lib.js';

function makeWoodTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#7b4824';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 64; i++) {
    ctx.fillStyle = i % 2 ? 'rgba(48,24,10,0.16)' : 'rgba(176,110,56,0.12)';
    ctx.fillRect(0, i * 4, 256, 2 + (i % 3));
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Vintage wooden box 3D turntable built with Three.js.
 */
export default function Turntable3D({ playing, cover, accent = '#fcbf0c' }) {
  const hostRef = useRef(null);
  const stateRef = useRef({ playing, accent });
  const labelMatRef = useRef(null);

  stateRef.current = { playing, accent };

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const w = host.clientWidth || 340;
    const h = host.clientHeight || 310;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, w / h, 0.1, 50);
    camera.position.set(0, 5.7, 2.35);
    camera.lookAt(0, 0.05, -0.15);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    host.innerHTML = '';
    host.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xfff6ea, 1.35));
    const key = new THREE.DirectionalLight(0xfff0d6, 1.8);
    key.position.set(3.5, 7, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xaad0ff, 0.65);
    rim.position.set(-4, 3, -3);
    scene.add(rim);

    const woodTex = makeWoodTexture();
    const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.58, metalness: 0.06 });
    const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x462511, roughness: 0.65 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xd8dce4, metalness: 0.85, roughness: 0.22 });

    const deck = new THREE.Group();
    scene.add(deck);

    // Wooden box base + inner deck board
    const base = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.34, 3.2), woodMat);
    base.position.y = -0.22;
    deck.add(base);

    // Raised wooden rim walls
    const wallH = 0.24;
    const wallT = 0.14;
    const frontWall = new THREE.Mesh(new THREE.BoxGeometry(3.6, wallH, wallT), darkWoodMat);
    frontWall.position.set(0, -0.02, 1.53);
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(wallT, wallH, 3.2), darkWoodMat);
    leftWall.position.set(-1.73, -0.02, 0);
    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(wallT, wallH, 3.2), darkWoodMat);
    rightWall.position.set(1.73, -0.02, 0);
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(3.6, wallH, wallT), darkWoodMat);
    backWall.position.set(0, -0.02, -1.53);
    deck.add(frontWall, leftWall, rightWall, backWall);

    // Front brass/chrome clasp
    const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.08), chromeMat);
    clasp.position.set(0, 0.04, 1.62);
    deck.add(clasp);

    // Open hinged wooden lid at the back
    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, 0.1, -1.56);
    lidGroup.rotation.x = -0.32;
    deck.add(lidGroup);

    const lidPanel = new THREE.Mesh(new THREE.BoxGeometry(3.62, 0.62, 0.18), woodMat);
    lidPanel.position.set(0, 0.31, 0);
    lidGroup.add(lidPanel);

    const lidClasp = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.16, 0.22), chromeMat);
    lidClasp.position.set(0, 0.56, 0.02);
    lidGroup.add(lidClasp);

    // Vinyl disc group
    const vinylGroup = new THREE.Group();
    vinylGroup.position.set(-0.18, 0.01, 0.06);
    deck.add(vinylGroup);

    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(1.24, 1.24, 0.04, 64),
      new THREE.MeshStandardMaterial({ color: 0x111013, metalness: 0.42, roughness: 0.24 })
    );
    vinylGroup.add(disc);

    // Concentric vinyl grooves
    [0.54, 0.68, 0.82, 0.96, 1.1].forEach((r) => {
      const groove = new THREE.Mesh(
        new THREE.RingGeometry(r, r + 0.012, 64),
        new THREE.MeshBasicMaterial({ color: 0x2c2830, side: THREE.DoubleSide })
      );
      groove.rotation.x = -Math.PI / 2;
      groove.position.y = 0.022;
      vinylGroup.add(groove);
    });

    // Cream / album-art center label + gold rim
    const labelRim = new THREE.Mesh(
      new THREE.RingGeometry(0.39, 0.43, 48),
      new THREE.MeshBasicMaterial({ color: 0xd6b072, side: THREE.DoubleSide })
    );
    labelRim.rotation.x = -Math.PI / 2;
    labelRim.position.y = 0.023;
    vinylGroup.add(labelRim);

    const labelMat = new THREE.MeshStandardMaterial({ color: 0xf3ead8, roughness: 0.5 });
    labelMatRef.current = labelMat;
    const label = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.39, 0.044, 48), labelMat);
    label.position.y = 0.002;
    vinylGroup.add(label);

    const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.14, 16), chromeMat);
    spindle.position.y = 0.06;
    vinylGroup.add(spindle);

    // Vintage chrome S-tonearm assembly (top-right)
    const armPivot = new THREE.Group();
    armPivot.position.set(1.24, 0.06, -1.04);
    deck.add(armPivot);

    const gimbal = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 0.14, 24), new THREE.MeshStandardMaterial({ color: 0x232024, roughness: 0.5 }));
    armPivot.add(gimbal);

    const gimbalRing = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.18, 24), chromeMat);
    armPivot.add(gimbalRing);

    const armSwivel = new THREE.Group();
    armSwivel.position.y = 0.12;
    armPivot.add(armSwivel);

    const armShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.55, 16), chromeMat);
    armShaft.rotation.x = Math.PI / 2;
    armShaft.position.set(0, 0.02, 0.76);
    armSwivel.add(armShaft);

    const headShell = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.07, 0.28),
      new THREE.MeshStandardMaterial({ color: 0xd92d3f, roughness: 0.38 })
    );
    headShell.position.set(0, 0.01, 1.54);
    headShell.rotation.y = 0.14;
    armSwivel.add(headShell);

    let raf = 0;
    let speed = 0;
    let armYaw = 0.16;
    let armPitch = -0.1;
    let prev = performance.now();

    const animate = (now) => {
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      const isPlaying = stateRef.current.playing;

      const targetSpeed = isPlaying && !rm ? 2.1 : 0;
      speed += (targetSpeed - speed) * (1 - Math.exp(-dt * 4));
      vinylGroup.rotation.y -= speed * dt;

      const targetYaw = isPlaying ? -0.26 : 0.16;
      const targetPitch = isPlaying ? 0.02 : -0.1;
      const k = 1 - Math.exp(-dt * 6);
      armYaw += (targetYaw - armYaw) * k;
      armPitch += (targetPitch - armPitch) * k;
      armSwivel.rotation.y = armYaw;
      armSwivel.rotation.x = armPitch;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    const onResize = () => {
      if (!host) return;
      const nw = host.clientWidth || 340;
      const nh = host.clientHeight || 310;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh, false);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(host);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      woodTex.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const mat = labelMatRef.current;
    if (!mat) return;
    if (!cover) return;
    const loader = new THREE.TextureLoader();
    loader.load(cover, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      mat.map = tex;
      mat.color.set(0xffffff);
      mat.needsUpdate = true;
    });
  }, [cover, accent]);

  return <div className="tt3d" ref={hostRef} aria-hidden="true" />;
}
