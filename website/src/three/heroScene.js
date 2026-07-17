import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";

/**
 * Cinematic 3D hero: a glossy, floating YouTube-style play button lit by a
 * studio environment map, wrapped in a glowing halo and a drifting particle
 * field, with mouse parallax and bloom post-processing. Returns a cleanup fn.
 */
export function mountHeroScene(container) {
  if (!container) return () => {};

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  } catch {
    return () => {};
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DPR = Math.min(window.devicePixelRatio, 2);
  renderer.setPixelRatio(DPR);
  renderer.setClearColor(0x08080c, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  container.appendChild(renderer.domElement);
  renderer.domElement.style.display = "block";

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x08080c, 0.028);

  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(0, 0.2, 9.5);

  // studio reflections
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  // ——— radial glow texture (for halo + particles) ———
  function radialTexture(inner, outer) {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const ctx = c.getContext("2d");
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, inner);
    g.addColorStop(1, outer);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }
  const glowTex = radialTexture("rgba(255,60,90,0.9)", "rgba(255,60,90,0)");

  // ——— the logo group ———
  const logo = new THREE.Group();

  const slab = new THREE.Mesh(
    new RoundedBoxGeometry(3.5, 2.45, 0.66, 8, 0.36),
    new THREE.MeshPhysicalMaterial({
      color: 0xff2547,
      roughness: 0.18,
      metalness: 0.1,
      clearcoat: 1,
      clearcoatRoughness: 0.14,
      envMapIntensity: 1.4,
      emissive: 0xff2547,
      emissiveIntensity: 0.08,
    })
  );
  logo.add(slab);

  const s = 0.64;
  const tri = new THREE.Shape();
  tri.moveTo(-0.46 * s, 0.8 * s);
  tri.lineTo(0.92 * s, 0);
  tri.lineTo(-0.46 * s, -0.8 * s);
  tri.closePath();
  const play = new THREE.Mesh(
    new THREE.ExtrudeGeometry(tri, {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.06,
      bevelSegments: 5,
    }),
    new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.22,
      metalness: 0.0,
      clearcoat: 0.7,
      envMapIntensity: 1.1,
    })
  );
  play.position.set(0.03, 0, 0.32);
  logo.add(play);

  // halo behind the logo
  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: glowTex, color: 0xff3a58, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  halo.scale.set(8, 8, 1);
  halo.position.z = -1.6;
  halo.material.opacity = 0.55;
  logo.add(halo);

  logo.rotation.set(0.05, -0.38, 0);
  scene.add(logo);

  // ——— particle field ———
  const COUNT = 340;
  const positions = new Float32Array(COUNT * 3);
  const seeds = new Float32Array(COUNT);
  for (let i = 0; i < COUNT; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 22;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 13;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    seeds[i] = Math.random() * Math.PI * 2;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({
      size: 0.07,
      map: glowTex,
      color: 0xffd0d8,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    })
  );
  scene.add(particles);

  // ——— lights (env map does most of it; add key + rim for punch) ———
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));
  const key = new THREE.DirectionalLight(0xffffff, 1.1);
  key.position.set(4, 6, 6);
  scene.add(key);
  const rim = new THREE.PointLight(0xff2547, 2.4, 30);
  rim.position.set(-4, 1, -2);
  scene.add(rim);

  // ——— post-processing: bloom ———
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.42, 0.45, 0.82);
  composer.addPass(bloom);

  // ——— layout ———
  function layout() {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    bloom.resolution.set(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();

    const wide = w > 900;
    const halfW = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z * camera.aspect;
    logo.position.x = wide ? halfW * 0.5 : 0;
    logo.position.y = wide ? 0.1 : 0.4;
    logo.scale.setScalar(wide ? Math.min(0.92, (halfW * 0.42) / 2.1) : Math.min(0.82, w / 520));
  }
  layout();
  const ro = new ResizeObserver(layout);
  ro.observe(container);

  // ——— interaction ———
  const pointer = { x: 0, y: 0 };
  function onMove(e) {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  }
  if (!reduceMotion) window.addEventListener("pointermove", onMove, { passive: true });

  // ——— loop ———
  const clock = new THREE.Clock();
  let raf = 0;
  let running = true;

  function render() {
    const t = clock.getElapsedTime();
    if (!reduceMotion) {
      logo.rotation.y = -0.38 + Math.sin(t * 0.35) * 0.17 + pointer.x * 0.25;
      logo.rotation.x = 0.05 + Math.sin(t * 0.5) * 0.05 + pointer.y * 0.14;
      const baseY = container.clientWidth > 900 ? 0.1 : 0.4;
      logo.position.y = baseY + Math.sin(t * 0.85) * 0.14;
      halo.material.opacity = 0.5 + Math.sin(t * 1.6) * 0.14;
      particles.rotation.y = t * 0.02;
      const arr = pGeo.attributes.position.array;
      for (let i = 0; i < COUNT; i++) {
        arr[i * 3 + 1] += Math.sin(t * 0.6 + seeds[i]) * 0.0016;
      }
      pGeo.attributes.position.needsUpdate = true;
    }
    composer.render();
  }

  function frame() {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    render();
  }

  if (reduceMotion) {
    render();
  } else {
    frame();
  }

  function onVisibility() {
    if (document.hidden) {
      running = false;
      cancelAnimationFrame(raf);
    } else if (!reduceMotion) {
      running = true;
      clock.getDelta();
      frame();
    }
  }
  document.addEventListener("visibilitychange", onVisibility);

  // ——— cleanup ———
  return () => {
    running = false;
    cancelAnimationFrame(raf);
    ro.disconnect();
    window.removeEventListener("pointermove", onMove);
    document.removeEventListener("visibilitychange", onVisibility);
    composer.dispose();
    pmrem.dispose();
    renderer.dispose();
    glowTex.dispose();
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        mats.forEach((m) => m.dispose());
      }
    });
    if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
  };
}
