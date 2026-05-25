// Closing
import * as THREE from 'three';
import { PALETTE, makeRenderer, makeCamera, onResize, disposeScene } from './noise.js';

// Closing: gentle confetti-ish drift
export function createClosingScene(container) {
  let renderer, camera, scene, ro, pieces = [];
  return {
    init() {
      renderer = makeRenderer(container);
      camera = makeCamera(container, 55);
      camera.position.z = 6;
      scene = new THREE.Scene();
      const colors = [PALETTE.teal, PALETTE.orange, PALETTE.ink, PALETTE.tealDeep];
      for (let i = 0; i < 40; i++) {
        const mat = new THREE.MeshBasicMaterial({ color: colors[i % 4], transparent: true, opacity: 0.32 });
        const m = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.04), mat);
        m.position.set((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 6, -Math.random() * 3);
        m.rotation.z = Math.random() * Math.PI;
        m.userData = { vy: -0.002 - Math.random() * 0.003, vr: (Math.random() - 0.5) * 0.01 };
        scene.add(m);
        pieces.push(m);
      }
      ro = onResize(renderer, camera, container);
    },
    animate(t) {
      pieces.forEach(p => {
        p.position.y += p.userData.vy;
        p.rotation.z += p.userData.vr;
        if (p.position.y < -3.5) { p.position.y = 3.5; p.position.x = (Math.random() - 0.5) * 10; }
      });
      renderer.render(scene, camera);
    },
    dispose() { ro?.disconnect(); disposeScene(scene); renderer.dispose(); renderer.domElement.remove(); pieces = []; }
  };
}
