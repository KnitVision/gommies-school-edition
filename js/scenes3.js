// Validation · Market · Business
import * as THREE from 'three';
import { PALETTE, makeRenderer, makeCamera, onResize, disposeScene } from './noise.js';

// Validation: counting upward lines (subtle)
export function createValidationScene(container) {
  let renderer, camera, scene, ro, lines = [];
  return {
    init() {
      renderer = makeRenderer(container);
      camera = makeCamera(container, 50);
      camera.position.z = 6;
      scene = new THREE.Scene();
      for (let i = 0; i < 18; i++) {
        const pts = [];
        for (let j = 0; j < 30; j++) {
          pts.push(new THREE.Vector3(j * 0.2 - 3, Math.sin(j * 0.3 + i) * 0.4 + i * 0.18 - 1.6, 0));
        }
        const geo = new THREE.BufferGeometry().setFromPoints(pts);
        const mat = new THREE.LineBasicMaterial({ color: i % 3 === 0 ? PALETTE.orange : PALETTE.teal, transparent: true, opacity: 0.1 });
        const line = new THREE.Line(geo, mat);
        line.position.x = 2;
        line.userData.phase = i * 0.3;
        scene.add(line);
        lines.push(line);
      }
      ro = onResize(renderer, camera, container);
    },
    animate(t) {
      lines.forEach(l => { l.position.x = 2 + Math.sin(t * 0.0003 + l.userData.phase) * 0.25; });
      renderer.render(scene, camera);
    },
    dispose() { ro?.disconnect(); disposeScene(scene); renderer.dispose(); renderer.domElement.remove(); lines = []; }
  };
}

// Market: nested rings (TAM/SAM/SOM motif)
export function createMarketScene(container) {
  let renderer, camera, scene, ro, group;
  return {
    init() {
      renderer = makeRenderer(container);
      camera = makeCamera(container, 55);
      camera.position.set(0, 0, 6);
      scene = new THREE.Scene();
      group = new THREE.Group();
      const sizes = [2.6, 1.8, 1.1];
      const colors = [PALETTE.teal, PALETTE.orange, PALETTE.ink];
      sizes.forEach((s, i) => {
        const ring = new THREE.Mesh(
          new THREE.RingGeometry(s, s + 0.012, 128),
          new THREE.MeshBasicMaterial({ color: colors[i], transparent: true, opacity: 0.22 - i * 0.04, side: THREE.DoubleSide })
        );
        group.add(ring);
      });
      group.position.set(-3, 0, -1);
      scene.add(group);
      ro = onResize(renderer, camera, container);
    },
    animate(t) {
      if (!group) return;
      group.rotation.z = t * 0.00005;
      group.children.forEach((c, i) => { c.rotation.z = t * (0.0001 * (i + 1)) * (i % 2 ? -1 : 1); });
      renderer.render(scene, camera);
    },
    dispose() { ro?.disconnect(); disposeScene(scene); renderer.dispose(); renderer.domElement.remove(); }
  };
}

// Business: floating coin-like discs
export function createBusinessScene(container) {
  let renderer, camera, scene, ro, discs = [];
  return {
    init() {
      renderer = makeRenderer(container);
      camera = makeCamera(container, 50);
      camera.position.set(0, 0, 7);
      scene = new THREE.Scene();
      for (let i = 0; i < 10; i++) {
        const c = i % 2 ? PALETTE.orange : PALETTE.teal;
        const d = new THREE.Mesh(
          new THREE.CircleGeometry(0.4, 32),
          new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.14 })
        );
        d.position.set((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 4, -Math.random() * 2);
        d.userData = { sx: d.position.x, sy: d.position.y, phase: Math.random() * Math.PI * 2 };
        scene.add(d);
        discs.push(d);
      }
      ro = onResize(renderer, camera, container);
    },
    animate(t) {
      discs.forEach((d, i) => {
        d.position.y = d.userData.sy + Math.sin(t * 0.0005 + d.userData.phase) * 0.3;
        d.rotation.z = t * 0.0002 * (i % 2 ? 1 : -1);
      });
      renderer.render(scene, camera);
    },
    dispose() { ro?.disconnect(); disposeScene(scene); renderer.dispose(); renderer.domElement.remove(); discs = []; }
  };
}
