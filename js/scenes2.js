// Circles · Priority · Showcase
import * as THREE from 'three';
import { PALETTE, makeRenderer, makeCamera, onResize, disposeScene } from './noise.js';

// Orbit of avatars around a center — "study circles"
export function createCirclesScene(container) {
  let renderer, camera, scene, group, ro;
  return {
    init() {
      renderer = makeRenderer(container);
      camera = makeCamera(container, 50);
      camera.position.set(0, 0, 7);
      scene = new THREE.Scene();
      group = new THREE.Group();

      // soft halo ring
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(2.1, 2.13, 128),
        new THREE.MeshBasicMaterial({ color: PALETTE.teal, transparent: true, opacity: 0.25, side: THREE.DoubleSide })
      );
      group.add(ring);

      // orbiting nodes
      const colors = [PALETTE.teal, PALETTE.orange, PALETTE.ink, PALETTE.tealDeep];
      const nodes = [];
      for (let i = 0; i < 8; i++) {
        const m = new THREE.Mesh(
          new THREE.SphereGeometry(0.18, 24, 24),
          new THREE.MeshBasicMaterial({ color: colors[i % 4], transparent: true, opacity: 0.85 })
        );
        const a = (i / 8) * Math.PI * 2;
        m.userData = { a, r: 2.2 };
        m.position.set(Math.cos(a) * 2.2, Math.sin(a) * 2.2, 0);
        group.add(m);
        nodes.push(m);
      }
      group.position.set(-3, 0.4, -1);
      scene.add(group);
      group.userData.nodes = nodes;
      ro = onResize(renderer, camera, container);
    },
    animate(t) {
      if (!group) return;
      const speed = 0.0004;
      group.userData.nodes.forEach((n, i) => {
        const a = n.userData.a + t * speed;
        n.position.x = Math.cos(a) * n.userData.r;
        n.position.y = Math.sin(a) * n.userData.r;
      });
      group.rotation.z = Math.sin(t * 0.0002) * 0.05;
      renderer.render(scene, camera);
    },
    dispose() { ro?.disconnect(); disposeScene(scene); renderer.dispose(); renderer.domElement.remove(); }
  };
}

// Priority: stacked bars rising and falling subtly
export function createPriorityScene(container) {
  let renderer, camera, scene, bars = [], ro;
  return {
    init() {
      renderer = makeRenderer(container);
      camera = makeCamera(container, 50);
      camera.position.set(0, 1.5, 7);
      camera.lookAt(0, 0, 0);
      scene = new THREE.Scene();
      const group = new THREE.Group();
      for (let i = 0; i < 14; i++) {
        const h = 0.4 + Math.random() * 1.8;
        const mat = new THREE.MeshBasicMaterial({
          color: i % 5 === 0 ? PALETTE.orange : PALETTE.teal,
          transparent: true, opacity: 0.18 + (i % 5 === 0 ? 0.1 : 0)
        });
        const m = new THREE.Mesh(new THREE.BoxGeometry(0.18, h, 0.18), mat);
        m.position.set((i - 7) * 0.4, h / 2 - 1.5, 0);
        m.userData.baseH = h;
        m.userData.phase = Math.random() * Math.PI * 2;
        group.add(m);
        bars.push(m);
      }
      group.position.set(3, 0.6, -1);
      group.rotation.x = -0.2;
      scene.add(group);
      ro = onResize(renderer, camera, container);
    },
    animate(t) {
      bars.forEach((b, i) => {
        const k = 1 + 0.18 * Math.sin(t * 0.001 + b.userData.phase);
        b.scale.y = k;
      });
      renderer.render(scene, camera);
    },
    dispose() { ro?.disconnect(); disposeScene(scene); renderer.dispose(); renderer.domElement.remove(); bars = []; }
  };
}

// Showcase: floating dotted grid backdrop
export function createShowcaseScene(container) {
  let renderer, camera, scene, points, ro;
  return {
    init() {
      renderer = makeRenderer(container);
      camera = makeCamera(container, 55);
      camera.position.set(0, 0, 6);
      scene = new THREE.Scene();
      const N = 32, M = 18;
      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(N * M * 3);
      let i = 0;
      for (let x = 0; x < N; x++) for (let y = 0; y < M; y++) {
        pos[i++] = (x - N / 2) * 0.34;
        pos[i++] = (y - M / 2) * 0.34;
        pos[i++] = 0;
      }
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.PointsMaterial({ color: PALETTE.ink, size: 0.03, transparent: true, opacity: 0.18 });
      points = new THREE.Points(geo, mat);
      scene.add(points);
      ro = onResize(renderer, camera, container);
    },
    animate(t) {
      if (!points) return;
      const arr = points.geometry.attributes.position.array;
      for (let k = 0; k < arr.length; k += 3) {
        arr[k + 2] = Math.sin((arr[k] + arr[k + 1] + t * 0.001)) * 0.18;
      }
      points.geometry.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    },
    dispose() { ro?.disconnect(); disposeScene(scene); renderer.dispose(); renderer.domElement.remove(); }
  };
}
