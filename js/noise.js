// Shared scene utilities.
import * as THREE from 'three';

export const PALETTE = {
  teal: new THREE.Color('#0D9488'),
  tealDeep: new THREE.Color('#0B7269'),
  orange: new THREE.Color('#C2410C'),
  cream: new THREE.Color('#FEF3EC'),
  ink: new THREE.Color('#1A1A1A'),
  paper: new THREE.Color('#F7F7F5'),
};

export function makeRenderer(container) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(container.clientWidth, container.clientHeight, false);
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);
  return renderer;
}

export function makeCamera(container, fov = 50) {
  const cam = new THREE.PerspectiveCamera(fov, container.clientWidth / container.clientHeight, 0.1, 100);
  cam.position.set(0, 0, 6);
  return cam;
}

export function onResize(renderer, camera, container) {
  const ro = new ResizeObserver(() => {
    const w = container.clientWidth, h = container.clientHeight;
    if (w === 0 || h === 0) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  });
  ro.observe(container);
  return ro;
}

export function disposeScene(scene) {
  scene.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) {
      if (Array.isArray(o.material)) o.material.forEach(m => m.dispose());
      else o.material.dispose();
    }
  });
}

// Simple hash noise for procedural drift.
export function hash(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
