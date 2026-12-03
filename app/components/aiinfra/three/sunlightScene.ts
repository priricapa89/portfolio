import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { EARTH_RADIUS_KM, declinationDeg, ssoInclinationDeg } from "~/data/aiinfra/orbit";
import { createEarth, createRenderer, createStars, createSunSprite, loadEarthTextures } from "./earth";

/**
 * Earth, Sun and a dawn-dusk sun-synchronous orbit, to scale (Earth radius = 1).
 * The satellite is drawn larger than life so it can be seen.
 * Orbit speed and Earth rotation keep their true ratio (about 14.8 orbits per
 * day), both sped up for display.
 */

const deg = Math.PI / 180;
const ORBIT_SECONDS = 22; // one displayed orbit
const ORBITS_PER_SIDEREAL_DAY = 14.8;

export interface SunlightController {
  setParams: (altitudeKm: number, dayOfYear: number) => void;
  setPlaying: (on: boolean) => void;
  setVisible: (on: boolean) => void;
  resize: () => void;
  dispose: () => void;
}

export async function mountSunlightScene(
  canvas: HTMLCanvasElement,
  onShadow: (inShadow: boolean) => void,
  opts: { playing: boolean },
): Promise<SunlightController> {
  const renderer = createRenderer(canvas);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 300);
  camera.position.set(0.95, 0.85, 4.4);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.minDistance = 2.6;
  controls.maxDistance = 7;
  controls.rotateSpeed = 0.55;
  controls.target.set(0, 0, 0);

  const textures = await loadEarthTextures(renderer);
  const earth = createEarth(textures, { segments: window.matchMedia("(max-width: 700px)").matches ? 96 : 160 });
  earth.earth.rotation.y = -1.25; // the Americas on the night side, Europe and Africa toward the day side, at start
  scene.add(earth.group);
  scene.add(createStars());

  const sun = createSunSprite(9);
  scene.add(sun);
  const sunLight = new THREE.DirectionalLight(0xfff0dc, 3.2);
  scene.add(sunLight);
  scene.add(new THREE.AmbientLight(0x334455, 0.35));

  // Earth's shadow: a cylinder of Earth's radius pointing away from the Sun.
  // Starts just behind the day-night plane so it never coincides with Earth's surface.
  const shadowGeo = new THREE.CylinderGeometry(1, 1, 7, 128, 1, true);
  shadowGeo.translate(0, -3.53, 0);
  const shadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide });
  const shadow = new THREE.Mesh(shadowGeo, shadowMat);
  scene.add(shadow);

  // Orbit line, coloured per point: ivory in sunlight, copper in shadow.
  const N = 720;
  const orbitPos = new Float32Array((N + 1) * 3);
  const orbitCol = new Float32Array((N + 1) * 3);
  const orbitGeo = new THREE.BufferGeometry();
  orbitGeo.setAttribute("position", new THREE.BufferAttribute(orbitPos, 3));
  orbitGeo.setAttribute("color", new THREE.BufferAttribute(orbitCol, 3));
  const orbitLine = new THREE.Line(orbitGeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.95 }));
  scene.add(orbitLine);

  // Satellite: a small body with two arrays facing the Sun, plus a glow so it reads at this scale.
  const sat = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.018, 0.018, 0.018),
    new THREE.MeshStandardMaterial({ color: 0xb8875f, metalness: 0.85, roughness: 0.35 }),
  );
  const panelMat = new THREE.MeshStandardMaterial({ color: 0x16223a, metalness: 0.4, roughness: 0.3, emissive: 0x0a0f1a });
  // Thin in z so the cells face +z, which lookAt() turns toward the Sun.
  const p1 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.016, 0.002), panelMat);
  const p2 = p1.clone();
  p1.position.x = 0.038;
  p2.position.x = -0.038;
  sat.add(body, p1, p2);
  const glowTex = createSunSprite(0.12);
  (glowTex.material as THREE.SpriteMaterial).opacity = 0.9;
  sat.add(glowTex);
  scene.add(sat);

  // State
  const sunDir = new THREE.Vector3(1, 0, 0);
  const u = new THREE.Vector3();
  const w = new THREE.Vector3();
  let radius = 1;
  let theta = 0.35;
  let playing = opts.playing;
  let visible = true;
  let lastShadow: boolean | null = null;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function inShadow(p: THREE.Vector3) {
    const along = p.dot(sunDir);
    if (along >= 0) return false;
    const perp = p.clone().addScaledVector(sunDir, -along);
    return perp.length() < 1;
  }

  function orbitPoint(t: number, out: THREE.Vector3) {
    return out.copy(u).multiplyScalar(Math.cos(t)).addScaledVector(w, Math.sin(t)).multiplyScalar(radius);
  }

  function setParams(altitudeKm: number, dayOfYear: number) {
    const dec = declinationDeg(dayOfYear) * deg;
    const inc = ssoInclinationDeg(altitudeKm) * deg;
    radius = (EARTH_RADIUS_KM + altitudeKm) / EARTH_RADIUS_KM;
    // Frame: +x toward the Sun's right ascension, +y = north.
    sunDir.set(Math.cos(dec), Math.sin(dec), 0).normalize();
    const n = new THREE.Vector3(Math.sin(inc), Math.cos(inc), 0); // orbit normal, node at 18:00
    u.set(0, 0, -1);
    w.crossVectors(n, u).normalize();

    earth.setSun(sunDir);
    sun.position.copy(sunDir).multiplyScalar(40);
    sunLight.position.copy(sunDir).multiplyScalar(10);
    shadow.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), sunDir);

    const p = new THREE.Vector3();
    const lit = new THREE.Color(0xf3e6da);
    const dark = new THREE.Color(0x9c5b4e);
    for (let k = 0; k <= N; k++) {
      orbitPoint((k / N) * Math.PI * 2, p);
      orbitPos.set([p.x, p.y, p.z], k * 3);
      const c = inShadow(p) ? dark : lit;
      orbitCol.set([c.r, c.g, c.b], k * 3);
    }
    orbitGeo.attributes.position.needsUpdate = true;
    orbitGeo.attributes.color.needsUpdate = true;
    orbitGeo.computeBoundingSphere();
    placeSat();
  }

  const tmp = new THREE.Vector3();
  function placeSat() {
    orbitPoint(theta, tmp);
    sat.position.copy(tmp);
    sat.lookAt(tmp.clone().add(sunDir)); // arrays face the Sun
    const s = inShadow(tmp);
    if (s !== lastShadow) {
      lastShadow = s;
      onShadow(s);
    }
  }

  function resize() {
    const r = canvas.getBoundingClientRect();
    const wpx = Math.max(1, r.width);
    const hpx = Math.max(1, r.height);
    renderer.setSize(wpx, hpx, false);
    camera.aspect = wpx / hpx;
    // Keep Earth and orbit in frame on narrow screens.
    camera.position.setLength(wpx / hpx < 0.9 ? 6.4 : wpx / hpx < 1.3 ? 5.2 : 4.6);
    camera.updateProjectionMatrix();
  }

  const clock = new THREE.Clock();
  let raf = 0;
  function frame() {
    raf = requestAnimationFrame(frame);
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    if (playing && !reduced) {
      theta += (dt / ORBIT_SECONDS) * Math.PI * 2;
      earth.earth.rotation.y += (dt / (ORBIT_SECONDS * ORBITS_PER_SIDEREAL_DAY)) * Math.PI * 2;
      placeSat();
    }
    controls.update();
    renderer.render(scene, camera);
  }

  resize();
  frame();

  return {
    setParams,
    setPlaying: (on) => {
      playing = on;
    },
    setVisible: (on) => {
      visible = on;
      if (on) clock.getDelta();
    },
    resize,
    dispose: () => {
      cancelAnimationFrame(raf);
      controls.dispose();
      earth.dispose();
      textures.forEach((t) => t.dispose());
      orbitGeo.dispose();
      shadowGeo.dispose();
      renderer.dispose();
    },
  };
}
