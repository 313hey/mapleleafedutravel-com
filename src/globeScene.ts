/* WebGL scene for the home page globe intro. Loaded on demand by GlobeIntro. */
import {
  AdditiveBlending,
  BackSide,
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  Group,
  Mesh,
  PerspectiveCamera,
  Points,
  RingGeometry,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
} from 'three'
import { CHINA_MASK, LAND_MASK } from './globeMask'

export const SCENE_DURATION = 6200

type LonLat = [number, number]

const DESTINATION: LonLat = [114.1, 22.6] // Shenzhen

/* Regions launch in the order the camera passes over them */
const ROUTES: Array<{ from: LonLat; at: number }> = [
  { from: [-118.2, 34.1], at: 250 }, // Los Angeles
  { from: [-123.1, 49.3], at: 380 }, // Vancouver
  { from: [-74.0, 40.7], at: 520 }, // New York
  { from: [-79.4, 43.7], at: 640 }, // Toronto
  { from: [-46.6, -23.5], at: 760 }, // São Paulo
  { from: [-0.1, 51.5], at: 1250 }, // London
  { from: [2.35, 48.9], at: 1360 }, // Paris
  { from: [13.4, 52.5], at: 1470 }, // Berlin
  { from: [-3.7, 40.4], at: 1560 }, // Madrid
  { from: [37.6, 55.8], at: 1750 }, // Moscow
  { from: [28.0, -26.2], at: 1950 }, // Johannesburg
  { from: [55.3, 25.2], at: 2150 }, // Dubai
  { from: [151.2, -33.9], at: 2450 }, // Sydney
  { from: [174.8, -36.8], at: 2550 }, // Auckland
  { from: [103.8, 1.35], at: 2700 }, // Singapore
  { from: [139.7, 35.7], at: 2850 }, // Tokyo
]
const FLIGHT_TIME = 1700

const rad = Math.PI / 180
const clamp01 = (t: number) => Math.max(0, Math.min(1, t))
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))

function toVec([lon, lat]: LonLat, r = 1) {
  const cl = Math.cos(lat * rad)
  return new Vector3(cl * Math.sin(lon * rad) * r, Math.sin(lat * rad) * r, cl * Math.cos(lon * rad) * r)
}

function decode(b64: string) {
  const bin = atob(b64)
  const out = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i)
  return out
}

function buildDots() {
  const land = decode(LAND_MASK.data)
  const china = decode(CHINA_MASK.data)
  const isLand = (lon: number, lat: number) => {
    const c = Math.floor((lon + 180) / LAND_MASK.cell)
    const r = Math.floor((90 - lat) / LAND_MASK.cell)
    if (c < 0 || c >= LAND_MASK.width || r < 0 || r >= LAND_MASK.height) return false
    const i = r * LAND_MASK.width + c
    return (land[i >> 3] >> (i & 7)) & 1
  }
  const isChina = (lon: number, lat: number) => {
    const c = Math.floor((lon - CHINA_MASK.west) / CHINA_MASK.cell)
    const r = Math.floor((CHINA_MASK.north - lat) / CHINA_MASK.cell)
    if (c < 0 || c >= CHINA_MASK.width || r < 0 || r >= CHINA_MASK.height) return false
    const i = r * CHINA_MASK.width + c
    return (china[i >> 3] >> (i & 7)) & 1
  }
  const positions: number[] = []
  const flags: number[] = []
  const step = 0.72
  for (let lat = -57; lat <= 82; lat += step) {
    const lonStep = step / Math.max(0.15, Math.cos(lat * rad))
    const offset = (Math.round(lat / step) % 2) * lonStep * 0.5
    for (let lon = -180 + offset; lon < 180; lon += lonStep) {
      if (!isLand(lon, lat)) continue
      const v = toVec([lon, lat], 1.002)
      positions.push(v.x, v.y, v.z)
      const cn = isChina(lon, lat) ? 1 : 0
      flags.push(cn, Math.random())
    }
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(positions), 3))
  geometry.setAttribute('aInfo', new BufferAttribute(new Float32Array(flags), 2))
  return geometry
}

/* Great-circle arc that rises off the surface; higher for longer routes */
function buildArc(from: LonLat, to: LonLat) {
  const a = toVec(from)
  const b = toVec(to)
  const omega = a.angleTo(b)
  const lift = 0.06 + 0.42 * (omega / Math.PI)
  const pts: Vector3[] = []
  const steps = 80
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const k1 = Math.sin((1 - t) * omega) / Math.sin(omega)
    const k2 = Math.sin(t * omega) / Math.sin(omega)
    const p = a.clone().multiplyScalar(k1).add(b.clone().multiplyScalar(k2))
    p.multiplyScalar(1.004 + Math.sin(Math.PI * t) * lift)
    pts.push(p)
  }
  return new CatmullRomCurve3(pts)
}

const arcVertex = /* glsl */ `
  varying float vAlong;
  void main() {
    vAlong = uv.x;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`
const arcFragment = /* glsl */ `
  uniform float uHead;
  uniform float uTrail;
  uniform float uFade;
  uniform float uIntensity;
  uniform vec3 uTail;
  uniform vec3 uTip;
  varying float vAlong;
  void main() {
    if (vAlong > uHead) discard;
    float t = clamp((vAlong - (uHead - uTrail)) / uTrail, 0.0, 1.0);
    float settled = smoothstep(0.0, 1.0, vAlong) * 0.22;
    float alpha = max(pow(t, 1.6), settled) * uFade * uIntensity;
    vec3 col = mix(uTail, uTip, pow(t, 2.0));
    gl_FragColor = vec4(col, alpha);
  }
`

export function startGlobeScene(canvas: HTMLCanvasElement, onDone: () => void) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  renderer.setPixelRatio(dpr)
  renderer.setClearColor(0x000000, 0)

  const scene = new Scene()
  const camera = new PerspectiveCamera(36, 1, 0.1, 100)

  const globe = new Group()
  globe.rotation.order = 'XYZ'
  scene.add(globe)

  // Planet body: deep navy with a soft lit side and a cool rim
  const body = new Mesh(
    new SphereGeometry(1, 96, 96),
    new ShaderMaterial({
      uniforms: { uLight: { value: new Vector3(-0.6, 0.55, 0.6).normalize() } },
      vertexShader: /* glsl */ `
        varying vec3 vNormal; varying vec3 vView;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uLight; varying vec3 vNormal; varying vec3 vView;
        void main() {
          float diffuse = max(dot(vNormal, uLight), 0.0);
          float rim = pow(1.0 - max(dot(vNormal, vView), 0.0), 3.0);
          vec3 base = mix(vec3(0.010, 0.016, 0.034), vec3(0.035, 0.065, 0.13), diffuse);
          vec3 col = base + vec3(0.18, 0.42, 1.0) * rim * 0.55;
          gl_FragColor = vec4(col, 1.0);
        }`,
    }),
  )
  globe.add(body)

  // Land dots
  const dotMaterial = new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uChina: { value: 0 },
      uSize: { value: 3.1 * dpr },
      uLight: { value: new Vector3(-0.6, 0.55, 0.6).normalize() },
    },
    vertexShader: /* glsl */ `
      attribute vec2 aInfo;
      uniform float uSize; uniform float uTime; uniform float uChina; uniform vec3 uLight;
      varying float vChina; varying float vLight; varying float vFacing; varying float vTwinkle;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vec3 n = normalize(normalMatrix * position);
        vFacing = dot(n, normalize(-mv.xyz));
        vLight = 0.35 + 0.65 * max(dot(n, uLight), 0.0);
        vChina = aInfo.x;
        vTwinkle = 0.85 + 0.15 * sin(uTime * 2.0 + aInfo.y * 40.0);
        float grow = 1.0 + aInfo.x * uChina * 0.6;
        gl_PointSize = uSize * grow * (3.2 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uChina;
      varying float vChina; varying float vLight; varying float vFacing; varying float vTwinkle;
      void main() {
        if (vFacing < 0.0) discard;
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        if (d > 0.5) discard;
        float soft = smoothstep(0.5, 0.15, d);
        vec3 land = vec3(0.82, 0.9, 1.0) * (0.25 + 0.95 * vLight);
        vec3 red = mix(vec3(1.0, 0.24, 0.18), vec3(1.0, 0.62, 0.32), uChina * 0.35);
        vec3 col = mix(land, red * (0.8 + 0.6 * uChina), vChina);
        float a = soft * smoothstep(0.0, 0.25, vFacing) * mix(0.75 * vTwinkle, 1.0, vChina);
        gl_FragColor = vec4(col, a);
      }`,
  })
  globe.add(new Points(buildDots(), dotMaterial))

  // Atmosphere halo
  const atmosphere = new Mesh(
    new SphereGeometry(1.1, 64, 64),
    new ShaderMaterial({
      transparent: true,
      blending: AdditiveBlending,
      side: BackSide,
      depthWrite: false,
      uniforms: { uStrength: { value: 0 } },
      vertexShader: /* glsl */ `
        varying vec3 vNormal;
        void main() { vNormal = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        uniform float uStrength; varying vec3 vNormal;
        void main() {
          float i = pow(max(0.55 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0), 3.2);
          gl_FragColor = vec4(vec3(0.30, 0.58, 1.0) * i * 1.6 * uStrength, 1.0);
        }`,
    }),
  )
  scene.add(atmosphere)

  // Background stars for depth
  let starMat: ShaderMaterial
  {
    const count = 900
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const v = new Vector3(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1).normalize().multiplyScalar(18 + Math.random() * 14)
      pos.set([v.x, v.y, v.z], i * 3)
    }
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new BufferAttribute(pos, 3))
    starMat = new ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { uSize: { value: 1.4 * dpr }, uAlpha: { value: 0 } },
      vertexShader: /* glsl */ `uniform float uSize; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = uSize; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: /* glsl */ `uniform float uAlpha; void main(){ float d = length(gl_PointCoord-0.5); gl_FragColor = vec4(vec3(0.75,0.82,1.0), smoothstep(0.5,0.0,d) * uAlpha); }`,
    })
    scene.add(new Points(geometry, starMat))
  }

  function makeRing(inner: number, outer: number, color: string) {
    const ring = new Mesh(
      new RingGeometry(inner, outer, 64),
      new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        uniforms: { uColor: { value: new Color(color) }, uAlpha: { value: 0 } },
        vertexShader: /* glsl */ `void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: /* glsl */ `uniform vec3 uColor; uniform float uAlpha; void main(){ gl_FragColor = vec4(uColor, uAlpha); }`,
      }),
    )
    ring.scale.setScalar(0.001)
    return ring
  }

  // Flight arcs: a glowing halo tube and a bright core tube per route
  const tail = new Color('#ff3b30')
  const tip = new Color('#ffe2b0')
  const flights = ROUTES.map((route) => {
    const curve = buildArc(route.from, DESTINATION)
    const make = (radius: number, intensity: number) => {
      const material = new ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
        uniforms: {
          uHead: { value: 0 },
          uTrail: { value: 0.38 },
          uFade: { value: 1 },
          uIntensity: { value: intensity },
          uTail: { value: tail },
          uTip: { value: tip },
        },
        vertexShader: arcVertex,
        fragmentShader: arcFragment,
      })
      const mesh = new Mesh(new TubeGeometry(curve, 160, radius, 8, false), material)
      globe.add(mesh)
      return material
    }
    const halo = make(0.017, 0.38)
    const core = make(0.0048, 1.25)
    const origin = makeRing(0.022, 0.03, '#ffb08a')
    origin.position.copy(toVec(route.from, 1.003))
    origin.lookAt(origin.position.clone().multiplyScalar(2))
    globe.add(origin)
    return { ...route, halo, core, origin, landed: false }
  })

  // Landing shockwaves at the destination
  const destVec = toVec(DESTINATION, 1.004)
  const shocks = Array.from({ length: 5 }, () => {
    const ring = makeRing(0.9, 1, '#ff7a5c')
    ring.position.copy(destVec)
    ring.lookAt(destVec.clone().multiplyScalar(2))
    globe.add(ring)
    return { ring, start: -1 }
  })
  let shockIndex = 0
  const beacon = makeRing(0, 1, '#ffd2b8')
  beacon.position.copy(destVec)
  beacon.lookAt(destVec.clone().multiplyScalar(2))
  globe.add(beacon)

  const resize = () => {
    const w = canvas.clientWidth || window.innerWidth
    const h = canvas.clientHeight || window.innerHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  resize()
  window.addEventListener('resize', resize)

  const start = performance.now()
  let frame = 0
  let doneCalled = false
  let china = 0
  // Frame-rate check: if the device cannot keep up (under ~20 fps once the
  // shaders are warm), end the intro early instead of stuttering through it.
  let frames = 0
  let sampleStart = 0

  const render = (now: number) => {
    const t = now - start
    frames++
    if (frames === 4) sampleStart = now
    if (!doneCalled && frames > 4 && now - sampleStart >= 1200) {
      const fps = ((frames - 4) * 1000) / (now - sampleStart)
      if (fps < 20) {
        doneCalled = true
        onDone()
      }
      sampleStart = Number.POSITIVE_INFINITY
    }
    const narrow = camera.aspect < 0.8

    // Camera journey: Americas → Europe → Africa/Middle East → Asia, then push in on China
    const travel = easeInOutSine(clamp01(t / 4300))
    const lon = -100 + (DESTINATION[0] + 100) * travel
    const lat = 14 + (DESTINATION[1] + 6 - 14) * easeInOut(clamp01((t - 2200) / 2100))
    globe.rotation.set(lat * rad, -lon * rad, 0)

    const intro = easeOutExpo(clamp01(t / 1400))
    const push = easeInOut(clamp01((t - 4200) / 1700))
    // Keep the globe comfortably inside the frame on any aspect ratio
    const halfTan = Math.tan(18 * rad)
    const baseDistance = Math.max(5.5, 1 / (0.8 * halfTan * camera.aspect))
    camera.position.set(0, push * 0.08, baseDistance + (1 - intro) * 2.2 - push * baseDistance * 0.62)
    camera.lookAt(0, push * 0.05, 0)
    globe.position.y = (narrow ? 0.26 : 0.4) * (1 - push)
    atmosphere.position.y = globe.position.y

    atmosphere.material.uniforms.uStrength.value = intro
    starMat.uniforms.uAlpha.value = intro * 0.55 * (1 - push)
    dotMaterial.uniforms.uTime.value = t / 1000

    // Flights
    for (const flight of flights) {
      const local = (t - flight.at) / FLIGHT_TIME
      const head = clamp01(local) <= 0 ? 0 : easeInOut(clamp01(local)) * 1.0 + (local > 1 ? 0.4 : 0)
      const fade = 1 - clamp01((t - 4700) / 900)
      for (const mat of [flight.halo, flight.core]) {
        mat.uniforms.uHead.value = Math.min(head, 1.4)
        mat.uniforms.uFade.value = fade
      }
      const originT = clamp01((t - flight.at + 150) / 900)
      flight.origin.scale.setScalar(0.4 + originT * 1.6)
      ;(flight.origin.material as ShaderMaterial).uniforms.uAlpha.value = originT > 0 ? (1 - originT) * 0.9 : 0
      if (!flight.landed && local >= 1) {
        flight.landed = true
        shocks[shockIndex % shocks.length].start = t
        shockIndex++
        china = Math.min(1, china + 0.12)
      }
    }
    dotMaterial.uniforms.uChina.value = china * (0.85 + 0.15 * Math.sin(t / 180))

    for (const shock of shocks) {
      const mat = shock.ring.material as ShaderMaterial
      if (shock.start < 0) { mat.uniforms.uAlpha.value = 0; continue }
      const s = clamp01((t - shock.start) / 1100)
      shock.ring.scale.setScalar(0.01 + easeOutExpo(s) * 0.09)
      mat.uniforms.uAlpha.value = (1 - s) * (1 - s) * 0.9
    }
    const beaconPulse = (t % 900) / 900
    beacon.scale.setScalar(0.006 + 0.004 * Math.sin(beaconPulse * Math.PI))
    ;(beacon.material as ShaderMaterial).uniforms.uAlpha.value = t > 1800 ? 0.95 : 0

    renderer.render(scene, camera)

    if (!doneCalled && t >= SCENE_DURATION - 700) {
      doneCalled = true
      onDone()
    }
    if (t < SCENE_DURATION + 200) frame = requestAnimationFrame(render)
  }
  frame = requestAnimationFrame(render)

  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('resize', resize)
    scene.traverse((object) => {
      const mesh = object as Mesh
      mesh.geometry?.dispose()
      const material = mesh.material as ShaderMaterial | undefined
      material?.dispose?.()
    })
    renderer.dispose()
  }
}
