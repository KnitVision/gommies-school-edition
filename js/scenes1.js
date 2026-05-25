// Preloader · Hero · Problem
import * as THREE from 'three';
import { PALETTE, makeRenderer, makeCamera, onResize, disposeScene } from './noise.js';

// ---- Preloader: drifting warm particles ----
export function createPreloaderScene(container) {
  let renderer, camera, scene, particles, ro;
  return {
    init() {
      renderer = makeRenderer(container);
      camera = makeCamera(container, 60);
      camera.position.z = 5;
      scene = new THREE.Scene();
      const count = 220;
      const geo = new THREE.BufferGeometry();
      const positions = new Float32Array(count * 3);
      const sizes = new Float32Array(count);
      for (let i = 0; i < count; i++) {
        positions[i * 3 + 0] = (Math.random() - 0.5) * 10;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
        sizes[i] = Math.random() * 0.06 + 0.02;
      }
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
      const mat = new THREE.PointsMaterial({ color: PALETTE.orange, size: 0.05, transparent: true, opacity: 0.55, sizeAttenuation: true });
      particles = new THREE.Points(geo, mat);
      scene.add(particles);
      ro = onResize(renderer, camera, container);
    },
    animate(t) {
      if (!particles) return;
      particles.rotation.z = t * 0.00006;
      particles.rotation.y = Math.sin(t * 0.0002) * 0.2;
      renderer.render(scene, camera);
    },
    dispose() {
      ro?.disconnect();
      disposeScene(scene);
      renderer.dispose();
      renderer.domElement.remove();
    }
  };
}

// ---- Hero: soft drifting blob mesh (cream / teal subtle) ----
export function createHeroScene(container) {
  let renderer, camera, scene, mesh, ro;
  return {
    init() {
      renderer = makeRenderer(container);
      camera = makeCamera(container, 45);
      camera.position.set(0, 0, 5.5);
      scene = new THREE.Scene();
      // big soft sphere shaded with vertex displacement vibe via noise on rotation
      const geo = new THREE.IcosahedronGeometry(2.6, 5);
      const mat = new THREE.MeshBasicMaterial({ color: PALETTE.tealDeep, wireframe: true, transparent: true, opacity: 0.08 });
      mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(2.2, -0.6, -1);
      scene.add(mesh);

      // accent points
      const pgeo = new THREE.BufferGeometry();
      const N = 140;
      const pos = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        const a = Math.random() * Math.PI * 2;
        const r = 2 + Math.random() * 1.6;
        pos[i*3]   = Math.cos(a) * r + 2.2;
        pos[i*3+1] = Math.sin(a) * r * 0.7 - 0.6;
        pos[i*3+2] = (Math.random() - 0.5) * 1.5 - 1;
      }
      pgeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const pmat = new THREE.PointsMaterial({ color: PALETTE.orange, size: 0.04, transparent: true, opacity: 0.55 });
      scene.add(new THREE.Points(pgeo, pmat));

      ro = onResize(renderer, camera, container);
    },
    animate(t) {
      if (!mesh) return;
      mesh.rotation.x = t * 0.00012;
      mesh.rotation.y = t * 0.00018;
      renderer.render(scene, camera);
    },
    dispose() { ro?.disconnect(); disposeScene(scene); renderer.dispose(); renderer.domElement.remove(); }
  };
}

// ---- Problem: three slow-rotating distorted rings ----
export function createProblemScene(container) {
  let renderer, camera, scene, group, ro;
  return {
    init() {
      renderer = makeRenderer(container);
      camera = makeCamera(container, 50);
      camera.position.z = 7;
      scene = new THREE.Scene();
      group = new THREE.Group();
      const colors = [PALETTE.orange, PALETTE.teal, PALETTE.ink];
      for (let i = 0; i < 3; i++) {
        const torus = new THREE.Mesh(
          new THREE.TorusGeometry(2 + i * 0.5, 0.012, 16, 200),
          new THREE.MeshBasicMaterial({ color: colors[i], transparent: true, opacity: 0.18 - i * 0.04 })
        );
        torus.rotation.x = Math.PI / 2 + i * 0.2;
        torus.rotation.z = i * 0.4;
        group.add(torus);
      }
      group.position.set(3, 0, -1);
      scene.add(group);
      ro = onResize(renderer, camera, container);
    },
    animate(t) {
      if (!group) return;
      group.rotation.z = t * 0.00008;
      group.children.forEach((c, i) => { c.rotation.y = t * (0.00005 + i * 0.00003); });
      renderer.render(scene, camera);
    },
    dispose() { ro?.disconnect(); disposeScene(scene); renderer.dispose(); renderer.domElement.remove(); }
  };
}
