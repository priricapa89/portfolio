import * as THREE from "three";

/**
 * Earth for the /AIinfra 3D scenes.
 * Imagery: NASA Blue Marble (day) and NASA Black Marble (night lights),
 * public-domain NASA imagery, resized for the web.
 * Lighting is computed per pixel from the Sun direction, so the day-night
 * line, night lights, ocean glint and twilight follow the Sun exactly.
 */

const TEX = "/aiinfra/textures";

export interface EarthBundle {
  group: THREE.Group;
  earth: THREE.Mesh;
  setSun: (dir: THREE.Vector3) => void;
  dispose: () => void;
}

export function loadEarthTextures(renderer: THREE.WebGLRenderer) {
  const loader = new THREE.TextureLoader();
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const load = (file: string, srgb: boolean) =>
    new Promise<THREE.Texture>((resolve, reject) => {
      loader.load(
        `${TEX}/${file}`,
        (t) => {
          t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
          t.anisotropy = aniso;
          resolve(t);
        },
        undefined,
        reject,
      );
    });
  return Promise.all([
    load("earth-day-2k.jpg", true),
    load("earth-night-2k.jpg", true),
    load("earth-water-1k.jpg", false),
  ]);
}

const earthVert = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vPosW;
  void main() {
    vUv = uv;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vPosW = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const earthFrag = /* glsl */ `
  uniform sampler2D dayMap;
  uniform sampler2D nightMap;
  uniform sampler2D waterMap;
  uniform vec3 sunDir;
  uniform float exposure;
  varying vec2 vUv;
  varying vec3 vNormalW;
  varying vec3 vPosW;

  void main() {
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(cameraPosition - vPosW);
    float d = dot(N, sunDir);

    vec3 day = texture2D(dayMap, vUv).rgb;
    vec3 nightTex = texture2D(nightMap, vUv).rgb;
    float water = texture2D(waterMap, vUv).r;

    // Daylight with a soft terminator (the Sun is a disc, the air scatters).
    float lit = smoothstep(-0.06, 0.22, d);
    vec3 dayCol = day * (0.12 + 1.05 * max(d, 0.0)) * exposure;

    // Ocean glint, warm, only on water and only in daylight.
    vec3 H = normalize(sunDir + V);
    float spec = pow(max(dot(N, H), 0.0), 180.0) * water * max(d, 0.0);
    dayCol += vec3(1.0, 0.86, 0.68) * spec * 0.32;

    // Night: city lights isolated from the bluish base map.
    float lights = max(nightTex.r - nightTex.b * 0.72, 0.0);
    vec3 nightCol = vec3(1.0, 0.76, 0.48) * pow(lights, 1.05) * 6.0 + nightTex * 0.1;

    vec3 col = mix(nightCol, dayCol, lit);

    // Twilight band.
    float tw = exp(-pow(d * 6.5, 2.0));
    col += vec3(0.9, 0.45, 0.22) * tw * 0.05;

    // Atmospheric scattering at the edge of the disc, on the lit side.
    float fres = pow(1.0 - max(dot(N, V), 0.0), 3.0);
    vec3 rim = mix(vec3(0.95, 0.55, 0.3), vec3(0.42, 0.66, 1.0), smoothstep(0.0, 0.4, d));
    col += rim * fres * smoothstep(-0.1, 0.45, d) * 0.7;

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const atmoVert = /* glsl */ `
  varying vec3 vNormalW;
  varying vec3 vPosW;
  void main() {
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vPosW = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const atmoFrag = /* glsl */ `
  uniform vec3 sunDir;
  uniform float strength;
  varying vec3 vNormalW;
  varying vec3 vPosW;
  void main() {
    vec3 N = normalize(vNormalW);
    vec3 V = normalize(cameraPosition - vPosW);
    float edge = 1.0 - abs(dot(N, V));
    float glow = pow(edge, 5.0);
    float d = dot(N, sunDir);
    float sunF = smoothstep(-0.35, 0.45, d);
    vec3 col = mix(vec3(0.95, 0.6, 0.38), vec3(0.45, 0.68, 1.0), smoothstep(0.0, 0.35, d));
    gl_FragColor = vec4(col * glow * sunF * strength, glow * sunF);
    #include <colorspace_fragment>
  }
`;

export function createEarth(
  textures: THREE.Texture[],
  { radius = 1, segments = 128, atmosphere = 1.028, exposure = 1.0, glow = 1.6 } = {},
): EarthBundle {
  const [dayMap, nightMap, waterMap] = textures;
  const sunDir = new THREE.Vector3(1, 0, 0);
  const geo = new THREE.SphereGeometry(radius, segments, segments / 2);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      dayMap: { value: dayMap },
      nightMap: { value: nightMap },
      waterMap: { value: waterMap },
      sunDir: { value: sunDir },
      exposure: { value: exposure },
    },
    vertexShader: earthVert,
    fragmentShader: earthFrag,
  });
  const earth = new THREE.Mesh(geo, mat);

  const atmoGeo = new THREE.SphereGeometry(radius * atmosphere, segments, segments / 2);
  const atmoMat = new THREE.ShaderMaterial({
    uniforms: { sunDir: { value: sunDir }, strength: { value: glow } },
    vertexShader: atmoVert,
    fragmentShader: atmoFrag,
    side: THREE.BackSide,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const atmo = new THREE.Mesh(atmoGeo, atmoMat);

  const group = new THREE.Group();
  group.add(earth, atmo);

  return {
    group,
    earth,
    setSun: (dir) => sunDir.copy(dir).normalize(),
    dispose: () => {
      geo.dispose();
      mat.dispose();
      atmoGeo.dispose();
      atmoMat.dispose();
    },
  };
}

/** Faint star field on a large sphere. Deterministic so renders repeat. */
export function createStars(count = 1400, radius = 90) {
  let seed = 11;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const u = rnd() * 2 - 1;
    const t = rnd() * Math.PI * 2;
    const s = Math.sqrt(1 - u * u);
    pos.set([radius * s * Math.cos(t), radius * u, radius * s * Math.sin(t)], i * 3);
    const b = 0.25 + rnd() * 0.6;
    const warm = rnd();
    col.set([b, b * (0.9 + warm * 0.08), b * (0.82 + (1 - warm) * 0.2)], i * 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const mat = new THREE.PointsMaterial({ size: 1.4, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false });
  return new THREE.Points(geo, mat);
}

/** Soft glow sprite for the Sun. */
export function createSunSprite(size = 7) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, "rgba(255,250,240,1)");
  grd.addColorStop(0.08, "rgba(255,236,205,0.95)");
  grd.addColorStop(0.22, "rgba(246,196,140,0.35)");
  grd.addColorStop(0.5, "rgba(214,140,90,0.08)");
  grd.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
  const s = new THREE.Sprite(mat);
  s.scale.set(size, size, 1);
  return s;
}

/** Shared renderer setup. */
export function createRenderer(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  const mobile = window.matchMedia("(max-width: 700px)").matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0x050406, 1);
  return renderer;
}
