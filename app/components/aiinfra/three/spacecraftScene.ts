import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { createEarth, createRenderer, createStars, loadEarthTextures } from "./earth";

/**
 * A conceptual orbital compute satellite. Generic parts only, proportions
 * chosen for legibility. It is not based on, and does not reproduce, any
 * company's design, and no dimensions are implied.
 */

export type PartId = "compute" | "arrays" | "radiators" | "optical" | "structure";

export interface SpacecraftController {
  select: (id: PartId | null) => void;
  setPlaying: (on: boolean) => void;
  setVisible: (on: boolean) => void;
  resize: () => void;
  dispose: () => void;
}

/* ── Procedural textures (canvas), so nothing is copied from a real design ── */

function canvasTex(size: number, draw: (g: CanvasRenderingContext2D, s: number) => void, srgb = true) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  draw(c.getContext("2d")!, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}

let seed = 7;
const rnd = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

function solarCells() {
  return canvasTex(1024, (g, s) => {
    g.fillStyle = "#aeb4ba";
    g.fillRect(0, 0, s, s);
    const cols = 8;
    const rows = 10;
    const gap = 6;
    const cw = s / cols;
    const ch = s / rows;
    for (let i = 0; i < cols; i++)
      for (let j = 0; j < rows; j++) {
        const x = i * cw + gap / 2;
        const y = j * ch + gap / 2;
        const w = cw - gap;
        const h = ch - gap;
        const tone = 18 + rnd() * 8;
        const grd = g.createLinearGradient(x, y, x + w, y + h);
        grd.addColorStop(0, `rgb(${tone},${tone + 10},${tone + 34})`);
        grd.addColorStop(1, `rgb(${tone - 6},${tone + 2},${tone + 22})`);
        g.fillStyle = grd;
        g.beginPath();
        const c = 7;
        g.moveTo(x + c, y);
        g.lineTo(x + w - c, y);
        g.lineTo(x + w, y + c);
        g.lineTo(x + w, y + h - c);
        g.lineTo(x + w - c, y + h);
        g.lineTo(x + c, y + h);
        g.lineTo(x, y + h - c);
        g.lineTo(x, y + c);
        g.closePath();
        g.fill();
        g.strokeStyle = "rgba(170,180,195,0.22)";
        g.lineWidth = 1;
        for (let k = 1; k < 9; k++) {
          g.beginPath();
          g.moveTo(x + 4, y + (h * k) / 9);
          g.lineTo(x + w - 4, y + (h * k) / 9);
          g.stroke();
        }
        g.strokeStyle = "rgba(200,205,215,0.5)";
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(x + w / 2, y + 3);
        g.lineTo(x + w / 2, y + h - 3);
        g.stroke();
      }
  });
}

function mliFoil() {
  // Multi-layer insulation: large soft wrinkles plus a few sharp creases.
  const draw = (g: CanvasRenderingContext2D, s: number, color: boolean) => {
    const base = g.createLinearGradient(0, 0, s, s);
    base.addColorStop(0, color ? "#c99363" : "#8a8a8a");
    base.addColorStop(1, color ? "#a8703f" : "#767676");
    g.fillStyle = base;
    g.fillRect(0, 0, s, s);
    g.filter = "blur(7px)";
    for (let i = 0; i < 260; i++) {
      const x = rnd() * s;
      const y = rnd() * s;
      const len = 60 + rnd() * 220;
      const ang = rnd() * Math.PI;
      const light = rnd() > 0.5;
      g.strokeStyle = color
        ? light ? `rgba(255,226,190,${0.03 + rnd() * 0.07})` : `rgba(90,50,24,${0.03 + rnd() * 0.07})`
        : light ? `rgba(255,255,255,${0.1 + rnd() * 0.2})` : `rgba(0,0,0,${0.1 + rnd() * 0.2})`;
      g.lineWidth = 8 + rnd() * 26;
      g.beginPath();
      g.moveTo(x, y);
      g.bezierCurveTo(
        x + Math.cos(ang) * len * 0.3 + (rnd() - 0.5) * 80, y + Math.sin(ang) * len * 0.3 + (rnd() - 0.5) * 80,
        x + Math.cos(ang) * len * 0.7 + (rnd() - 0.5) * 80, y + Math.sin(ang) * len * 0.7 + (rnd() - 0.5) * 80,
        x + Math.cos(ang) * len, y + Math.sin(ang) * len,
      );
      g.stroke();
    }
    g.filter = "blur(1px)";
    for (let i = 0; i < 90; i++) {
      const x = rnd() * s;
      const y = rnd() * s;
      const len = 30 + rnd() * 120;
      const ang = rnd() * Math.PI;
      g.strokeStyle = color ? `rgba(255,236,210,${0.08 + rnd() * 0.1})` : `rgba(255,255,255,${0.25 + rnd() * 0.25})`;
      g.lineWidth = 1 + rnd() * 1.5;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      g.stroke();
    }
    g.filter = "none";
    g.fillStyle = color ? "rgba(70,40,22,0.35)" : "rgba(0,0,0,0.45)";
    g.fillRect(0, s * 0.49, s, 4);
    g.fillRect(s * 0.33, 0, 4, s);
  };
  seed = 7;
  const map = canvasTex(1024, (g, s) => draw(g, s, true));
  seed = 7;
  const bump = canvasTex(1024, (g, s) => draw(g, s, false), false);
  return { map, bump };
}

function anodized() {
  return canvasTex(512, (g, s) => {
    g.fillStyle = "#2a2624";
    g.fillRect(0, 0, s, s);
    g.strokeStyle = "rgba(0,0,0,0.6)";
    g.lineWidth = 3;
    for (let i = 1; i < 4; i++) {
      g.beginPath();
      g.moveTo((s * i) / 4, 0);
      g.lineTo((s * i) / 4, s);
      g.stroke();
    }
    g.beginPath();
    g.moveTo(0, s / 2);
    g.lineTo(s, s / 2);
    g.stroke();
    g.fillStyle = "rgba(255,255,255,0.05)";
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 2; j++)
        for (let k = 0; k < 10; k++) g.fillRect((s * i) / 4 + 18, (s * j) / 2 + 26 + k * 20, s / 4 - 36, 7);
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 2; j++) {
        g.fillStyle = "rgba(200,190,180,0.35)";
        [
          [8, 8],
          [s / 4 - 12, 8],
          [8, s / 2 - 12],
          [s / 4 - 12, s / 2 - 12],
        ].forEach(([dx, dy]) => g.fillRect((s * i) / 4 + dx, (s * j) / 2 + dy, 4, 4));
      }
  });
}

function radiatorTex() {
  return canvasTex(512, (g, s) => {
    g.fillStyle = "#e7e2da";
    g.fillRect(0, 0, s, s);
    for (let i = 0; i < 16; i++) {
      const x = (s * (i + 0.5)) / 16;
      const grd = g.createLinearGradient(x - 10, 0, x + 10, 0);
      grd.addColorStop(0, "rgba(0,0,0,0)");
      grd.addColorStop(0.5, "rgba(120,110,100,0.25)");
      grd.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = grd;
      g.fillRect(x - 10, 0, 20, s);
    }
    g.fillStyle = "rgba(0,0,0,0.12)";
    for (let j = 1; j < 4; j++) g.fillRect(0, (s * j) / 4, s, 2);
  });
}

/* ── Model ── */

export async function mountSpacecraftScene(
  canvas: HTMLCanvasElement,
  pins: Record<PartId, HTMLElement | null>,
  onPick: (id: PartId) => void,
  opts: { playing: boolean },
): Promise<SpacecraftController> {
  const renderer = createRenderer(canvas);
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.55;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 400);
  camera.position.set(11.5, 5.2, 15.5);
  const controls = new OrbitControls(camera, canvas);
  controls.target.set(-2.6, -0.8, 0); // model sits right of centre, clear of the title
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.minDistance = 11;
  controls.maxDistance = 30;
  controls.minPolarAngle = 0.5;
  controls.maxPolarAngle = 2.1;
  controls.autoRotateSpeed = 0.35;

  const sunDir = new THREE.Vector3(-0.42, 0.86, 0.3).normalize();
  const sun = new THREE.DirectionalLight(0xfff1de, 3.4);
  sun.position.copy(sunDir).multiplyScalar(30);
  sun.castShadow = true;
  const small = window.matchMedia("(max-width: 700px)").matches;
  sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  sun.shadow.camera.left = sun.shadow.camera.bottom = -13;
  sun.shadow.camera.right = sun.shadow.camera.top = 13;
  sun.shadow.camera.near = 5;
  sun.shadow.camera.far = 60;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);
  scene.add(new THREE.HemisphereLight(0x23324a, 0x6f8fb4, 0.35)); // Earthshine from below
  scene.add(createStars(1200, 150));

  const textures = await loadEarthTextures(renderer);
  // Earth far below: a curved limb across the lower part of the frame.
  const earth = createEarth(textures, { radius: 120, segments: small ? 128 : 256, atmosphere: 1.008, exposure: 0.8, glow: 1.2 });
  earth.setSun(sunDir);
  earth.group.position.set(0, -142, -70);
  earth.earth.rotation.set(0.2, 2.2, 0); // open Pacific: little land detail to blur at this scale
  scene.add(earth.group);

  const parts: Record<PartId, THREE.Mesh[]> = { compute: [], arrays: [], radiators: [], optical: [], structure: [] };
  const sat = new THREE.Group();
  scene.add(sat);
  function add(part: PartId, mesh: THREE.Mesh) {
    mesh.userData.part = part;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parts[part].push(mesh);
    sat.add(mesh);
    return mesh;
  }

  // Materials (one per part so a selection can glow on its own).
  const foil = mliFoil();
  const mat = {
    foil: new THREE.MeshStandardMaterial({ map: foil.map, bumpMap: foil.bump, bumpScale: 0.9, color: 0xffffff, metalness: 1.0, roughness: 0.16, envMapIntensity: 1.8 }),
    computeBody: new THREE.MeshStandardMaterial({ map: anodized(), metalness: 0.55, roughness: 0.48 }),
    cells: new THREE.MeshStandardMaterial({ map: solarCells(), metalness: 0.3, roughness: 0.28 }),
    cellBack: new THREE.MeshStandardMaterial({ color: 0x3b3530, metalness: 0.2, roughness: 0.8 }),
    radiator: new THREE.MeshStandardMaterial({ map: radiatorTex(), metalness: 0.1, roughness: 0.55 }),
    pipe: new THREE.MeshStandardMaterial({ color: 0xb98a63, metalness: 0.9, roughness: 0.3 }),
    struct: new THREE.MeshStandardMaterial({ color: 0xc9c3bb, metalness: 0.85, roughness: 0.32 }),
    hinge: new THREE.MeshStandardMaterial({ color: 0x4a4440, metalness: 0.7, roughness: 0.45 }),
    termBody: new THREE.MeshStandardMaterial({ color: 0xdedad3, metalness: 0.6, roughness: 0.38 }),
    termShade: new THREE.MeshStandardMaterial({ color: 0x1b1917, metalness: 0.3, roughness: 0.6 }),
    lens: new THREE.MeshPhysicalMaterial({ color: 0x0c1622, metalness: 0.1, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.6 }),
    copper: new THREE.MeshStandardMaterial({ color: 0xc68f71, metalness: 0.9, roughness: 0.28 }),
  };
  const partMats = new Map<PartId, THREE.MeshStandardMaterial[]>();
  const track = (id: PartId, m: THREE.MeshStandardMaterial) => {
    const c = m.clone();
    partMats.set(id, [...(partMats.get(id) ?? []), c]);
    return c;
  };

  // Compute module (lower section) and avionics bus (upper, in foil).
  const cBody = track("compute", mat.computeBody);
  add("compute", new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.9, 2.6), cBody)).position.set(0, -0.9, 0);
  const busFoil = track("compute", mat.foil);
  add("compute", new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.7, 2.3), busFoil)).position.set(0, 0.9, 0);
  const trim = track("compute", mat.copper);
  add("compute", new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.08, 2.7), trim)).position.set(0, 0.02, 0);
  add("structure", new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.0, 0.35, 48), track("structure", mat.struct))).position.set(0, -2.03, 0);

  // Solar wings along ±x: four hinged panels each, cells facing up toward the Sun.
  const cellsM = track("arrays", mat.cells);
  const backM = track("arrays", mat.cellBack);
  const hingeM = track("structure", mat.hinge);
  const structM = track("structure", mat.struct);
  const panelW = 2.3;
  const panelD = 3.1;
  for (const side of [1, -1]) {
    const boom = add("structure", new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.7, 16), structM));
    boom.rotation.z = Math.PI / 2;
    boom.position.set(side * 2.0, 0.9, 0);
    add("structure", new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.3), hingeM)).position.set(side * 1.3, 0.9, 0);
    for (let k = 0; k < 4; k++) {
      const x = side * (2.95 + panelW / 2 + k * (panelW + 0.1));
      const panel = new THREE.Mesh(new THREE.BoxGeometry(panelW, 0.05, panelD), [backM, backM, cellsM, backM, backM, backM]);
      add("arrays", panel).position.set(x, 0.9, 0);
      if (k < 3) {
        const h = add("structure", new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, panelD * 0.9, 10), hingeM));
        h.rotation.x = Math.PI / 2;
        h.position.set(x + side * (panelW / 2 + 0.05), 0.9, 0);
      }
    }
    // Yoke struts from the boom end to the inner panel corners.
    for (const z of [1, -1]) {
      const a = new THREE.Vector3(side * 2.85, 0.9, 0);
      const b = new THREE.Vector3(side * 2.95, 0.9, z * panelD * 0.48);
      const len = a.distanceTo(b);
      const s = add("structure", new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, len, 8), structM));
      s.position.copy(a).add(b).multiplyScalar(0.5);
      s.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
    }
  }

  // Radiators along ±z, hanging below, edge-on to the Sun, with heat pipes.
  const radM = track("radiators", mat.radiator);
  const pipeM = track("radiators", mat.pipe);
  for (const side of [1, -1]) {
    const r = add("radiators", new THREE.Mesh(new THREE.BoxGeometry(2.2, 4.6, 0.06), radM));
    r.position.set(0, -3.6, side * 1.55);
    for (let k = 0; k < 6; k++) {
      const p = add("radiators", new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 4.5, 8), pipeM));
      p.position.set(-0.9 + k * 0.36, -3.6, side * (1.55 + 0.05));
    }
    const header = add("radiators", new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 12), pipeM));
    header.rotation.z = Math.PI / 2;
    header.position.set(0, -1.32, side * 1.55);
    const brace = add("structure", new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.5, 0.12), structM));
    brace.position.set(0, -1.75, side * 1.42);
  }

  // Optical terminals on top: gimbal, yoke, telescope, sunshade.
  const tBody = track("optical", mat.termBody);
  const tShade = track("optical", mat.termShade);
  const tCopper = track("optical", mat.copper);
  const tLens = mat.lens;
  const terminals: { pos: [number, number, number]; yaw: number; pitch: number }[] = [
    { pos: [0.65, 1.92, 0.65], yaw: 0.6, pitch: 0.35 },
    { pos: [-0.65, 1.92, -0.65], yaw: -2.5, pitch: 0.3 },
    { pos: [-0.65, 1.92, 0.7], yaw: 2.2, pitch: 0.55 },
  ];
  for (const t of terminals) {
    const g = new THREE.Group();
    g.position.set(...t.pos);
    g.rotation.y = t.yaw;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.3, 0.16, 32), tBody);
    base.userData.part = "optical";
    const forkL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 0.16), tBody);
    forkL.position.set(0.24, 0.28, 0);
    forkL.userData.part = "optical";
    const forkR = forkL.clone();
    forkR.position.x = -0.24;
    const scope = new THREE.Group();
    scope.position.y = 0.36;
    scope.rotation.x = -t.pitch;
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.5, 32), tBody);
    barrel.rotation.x = Math.PI / 2;
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.19, 0.22, 32, 1, true), tShade);
    shade.rotation.x = Math.PI / 2;
    shade.position.z = 0.34;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.018, 8, 40), tCopper);
    ring.position.z = 0.45;
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.15, 40), tLens);
    lens.position.z = 0.252;
    [barrel, shade, ring, lens].forEach((m) => {
      m.userData.part = "optical";
      scope.add(m);
    });
    g.add(base, forkL, forkR, scope);
    g.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        parts.optical.push(o as THREE.Mesh);
        o.castShadow = o.receiveShadow = true;
      }
    });
    sat.add(g);
  }

  sat.rotation.y = -0.25;
  sat.position.y = 0.4;

  // Hotspot anchors, in the satellite's own frame.
  const anchors: Record<PartId, THREE.Vector3> = {
    compute: new THREE.Vector3(1.31, -0.9, 0.6),
    arrays: new THREE.Vector3(-7.2, 0.95, 0.8),
    radiators: new THREE.Vector3(0.6, -4.4, 1.6),
    optical: new THREE.Vector3(0.65, 2.45, 0.85),
    structure: new THREE.Vector3(2.2, 0.9, 0.1),
  };

  let selected: PartId | null = null;
  let playing = opts.playing;
  let visible = true;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  controls.autoRotate = playing && !reduced;

  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let down: { x: number; y: number } | null = null;
  const onDown = (e: PointerEvent) => (down = { x: e.clientX, y: e.clientY });
  const onUp = (e: PointerEvent) => {
    if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5) return;
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObjects(sat.children, true)[0];
    const id = hit?.object.userData.part as PartId | undefined;
    if (id) onPick(id);
  };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointerup", onUp);

  function resize() {
    const r = canvas.getBoundingClientRect();
    const w = Math.max(1, r.width);
    const h = Math.max(1, r.height);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 0.9 ? 46 : w / h < 1.3 ? 36 : 30;
    camera.updateProjectionMatrix();
  }

  const v = new THREE.Vector3();
  const camDir = new THREE.Vector3();
  function placePins() {
    const r = canvas.getBoundingClientRect();
    camera.getWorldDirection(camDir);
    (Object.keys(anchors) as PartId[]).forEach((id) => {
      const el = pins[id];
      if (!el) return;
      v.copy(anchors[id]).applyMatrix4(sat.matrixWorld);
      const toPt = v.clone().sub(camera.position).normalize();
      v.project(camera);
      const x = (v.x * 0.5 + 0.5) * r.width;
      const y = (-v.y * 0.5 + 0.5) * r.height;
      const onScreen = v.z < 1 && x > 8 && x < r.width - 8 && y > 8 && y < r.height - 8 && toPt.dot(camDir) > 0;
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      el.style.opacity = onScreen ? "1" : "0";
      el.style.pointerEvents = onScreen ? "auto" : "none";
    });
  }

  const clock = new THREE.Clock();
  let raf = 0;
  function frame() {
    raf = requestAnimationFrame(frame);
    if (!visible) return;
    const t = clock.getElapsedTime();
    partMats.forEach((ms, id) => {
      const k = id === selected ? 0.07 + 0.05 * Math.sin(t * 3) : 0;
      ms.forEach((m) => {
        m.emissive.setHex(0xc68f71);
        m.emissiveIntensity = reduced && id === selected ? 0.1 : k;
      });
    });
    if (playing && !reduced) {
      earth.earth.rotation.y += 0.00012;
      sat.position.y = 0.4 + Math.sin(t * 0.4) * 0.06;
    }
    controls.update();
    sat.updateMatrixWorld();
    placePins();
    renderer.render(scene, camera);
  }

  resize();
  frame();

  return {
    select: (id) => {
      selected = id;
    },
    setPlaying: (on) => {
      playing = on;
      controls.autoRotate = on && !reduced;
    },
    setVisible: (on) => {
      visible = on;
    },
    resize,
    dispose: () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerup", onUp);
      controls.dispose();
      earth.dispose();
      textures.forEach((x) => x.dispose());
      sat.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh) m.geometry.dispose();
      });
      partMats.forEach((ms) => ms.forEach((m) => m.dispose()));
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
