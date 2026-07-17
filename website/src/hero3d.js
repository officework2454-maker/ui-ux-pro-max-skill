import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RectAreaLightUniformsLib } from "three/examples/jsm/lights/RectAreaLightUniformsLib.js";

/**
 * 3D hero: a floating, glossy YouTube-style play button with soft studio
 * lighting, mouse parallax and a slow idle rotation. Degrades to nothing
 * (plain hero) when WebGL is unavailable.
 */
export function initHero3D(container) {
  if (!container) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    return; // no WebGL — the hero copy stands on its own
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
  camera.position.set(0, 0.15, 9);

  // ——— the logo: rounded slab + extruded play triangle ———
  const logo = new THREE.Group();

  const slabGeo = new RoundedBoxGeometry(3.4, 2.4, 0.62, 6, 0.34);
  const slabMat = new THREE.MeshPhysicalMaterial({
    color: 0xff0032,
    roughness: 0.22,
    metalness: 0.06,
    clearcoat: 0.9,
    clearcoatRoughness: 0.18,
  });
  const slab = new THREE.Mesh(slabGeo, slabMat);
  logo.add(slab);

  const tri = new THREE.Shape();
  const s = 0.62;
  tri.moveTo(-0.45 * s, 0.78 * s);
  tri.lineTo(0.9 * s, 0);
  tri.lineTo(-0.45 * s, -0.78 * s);
  tri.closePath();
  const triGeo = new THREE.ExtrudeGeometry(tri, {
    depth: 0.16,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.05,
    bevelSegments: 4,
  });
  const triMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.28,
    metalness: 0,
    clearcoat: 0.6,
  });
  const play = new THREE.Mesh(triGeo, triMat);
  play.position.set(0.02, 0, 0.28);
  logo.add(play);

  logo.rotation.set(0.06, -0.35, 0);
  scene.add(logo);

  // ——— floating accent orbs (cheap, no shadows) ———
  const orbMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0a, roughness: 0.35, metalness: 0.1 });
  const orbs = [];
  const orbSpecs = [
    { r: 0.1, p: [-1.6, 2.0, -1.6], speed: 0.7 },
    { r: 0.08, p: [1.7, -1.4, -0.9], speed: 1.1 },
    { r: 0.06, p: [1.5, 1.7, -1.8], speed: 0.9 },
  ];
  for (const spec of orbSpecs) {
    const orb = new THREE.Mesh(new THREE.SphereGeometry(spec.r, 24, 24), orbMat);
    orb.position.set(...spec.p);
    orb.userData = { baseY: spec.p[1], speed: spec.speed, phase: Math.random() * Math.PI * 2 };
    orbs.push(orb);
    scene.add(orb);
  }

  // ——— lighting: ambient fill + key with shadows + rect softboxes ———
  RectAreaLightUniformsLib.init();

  scene.add(new THREE.AmbientLight(0xffffff, 0.75));

  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(4, 6, 5);
  scene.add(key);

  const softLeft = new THREE.RectAreaLight(0xffffff, 2.4, 6, 6);
  softLeft.position.set(-5, 2, 4);
  softLeft.lookAt(0, 0, 0);
  scene.add(softLeft);

  const rim = new THREE.RectAreaLight(0xfff1f2, 1.6, 4, 6);
  rim.position.set(4.5, -1, -3);
  rim.lookAt(0, 0, 0);
  scene.add(rim);

  // ——— layout: keep the logo right-of-center on wide screens ———
  function layout() {
    const { clientWidth: w, clientHeight: h } = container;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const wide = w > 860;
    // keep the logo inside the right 40% of the frame regardless of aspect
    const halfW = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z * camera.aspect;
    logo.position.x = wide ? halfW * 0.58 : 0;
    logo.position.y = wide ? 0 : 0.1;
    const scale = wide ? Math.min(0.8, (halfW * 0.38) / 2.1) : Math.min(0.72, w / 560);
    logo.scale.setScalar(scale);
    orbs.forEach((o, i) => {
      o.visible = wide;
      if (wide) o.position.x = logo.position.x + orbSpecs[i].p[0];
    });
  }
  layout();

  const ro = new ResizeObserver(layout);
  ro.observe(container);

  // ——— pointer parallax ———
  const pointer = { x: 0, y: 0 };
  function onPointerMove(e) {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  }
  if (!reduceMotion) window.addEventListener("pointermove", onPointerMove, { passive: true });

  // ——— animation loop (paused when tab is hidden) ———
  const clock = new THREE.Clock();
  let raf = 0;

  function frame() {
    raf = requestAnimationFrame(frame);
    const t = clock.getElapsedTime();

    if (!reduceMotion) {
      logo.rotation.y = -0.35 + Math.sin(t * 0.4) * 0.16 + pointer.x * 0.22;
      logo.rotation.x = 0.06 + Math.sin(t * 0.55) * 0.05 + pointer.y * 0.14;
      logo.position.y += (Math.sin(t * 0.9) * 0.12 + (container.clientWidth > 860 ? 0 : 0.1) - logo.position.y) * 0.04;
      for (const o of orbs) {
        o.position.y = o.userData.baseY + Math.sin(t * o.userData.speed + o.userData.phase) * 0.25;
      }
    }
    renderer.render(scene, camera);
  }

  if (reduceMotion) {
    // single static render — still shows the 3D logo, no motion
    renderer.render(scene, camera);
  } else {
    frame();
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
      } else {
        clock.getDelta();
        frame();
      }
    });
  }
}
