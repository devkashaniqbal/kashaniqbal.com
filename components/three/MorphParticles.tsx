"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/* ————————————————————————————————————————————————————————————
   Morphing particle field for the hero.
   One cloud of points continuously re-forms between shapes:
   neural network → brain → AI chip → (loop).
   All morphing happens on the GPU; the CPU only swaps target
   buffers between transitions.
   ———————————————————————————————————————————————————————————— */

type Shape = Float32Array;

const rand = (a: number, b: number) => a + Math.random() * (b - a);
const gauss = () => {
  // Box–Muller
  const u = 1 - Math.random();
  const v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};

function randomInSphere(r: number): [number, number, number] {
  for (;;) {
    const x = rand(-1, 1), y = rand(-1, 1), z = rand(-1, 1);
    if (x * x + y * y + z * z <= 1) return [x * r, y * r, z * r];
  }
}

function shuffleInPlace(arr: Float32Array, stride = 3) {
  const n = arr.length / stride;
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    for (let k = 0; k < stride; k++) {
      const t = arr[i * stride + k];
      arr[i * stride + k] = arr[j * stride + k];
      arr[j * stride + k] = t;
    }
  }
  return arr;
}

/* — 1. neural network: dense clusters on a sphere, joined by strands — */
function networkShape(n: number): Shape {
  const out = new Float32Array(n * 3);
  const nodeCount = 24;
  const R = 2.25;
  const nodes: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < nodeCount; i++) {
    const y = 1 - (i / (nodeCount - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    const jitter = rand(0.75, 1.05);
    nodes.push(new THREE.Vector3(Math.cos(th) * r, y, Math.sin(th) * r).multiplyScalar(R * jitter));
  }
  // edges: each node to its 3 nearest
  const edges: [number, number][] = [];
  nodes.forEach((a, i) => {
    nodes
      .map((b, j) => ({ j, d: a.distanceTo(b) }))
      .filter((o) => o.j !== i)
      .sort((p, q) => p.d - q.d)
      .slice(0, 3)
      .forEach(({ j }) => edges.push([i, j]));
  });

  const v = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    const roll = Math.random();
    if (roll < 0.5) {
      const c = nodes[Math.floor(Math.random() * nodeCount)];
      v.set(c.x + gauss() * 0.13, c.y + gauss() * 0.13, c.z + gauss() * 0.13);
    } else if (roll < 0.88) {
      const [a, b] = edges[Math.floor(Math.random() * edges.length)];
      const t = Math.random();
      v.lerpVectors(nodes[a], nodes[b], t);
      const s = 0.035;
      v.x += gauss() * s;
      v.y += gauss() * s;
      v.z += gauss() * s;
    } else {
      const [x, y, z] = randomInSphere(R * 1.15);
      v.set(x, y, z);
    }
    out[i * 3] = v.x;
    out[i * 3 + 1] = v.y;
    out[i * 3 + 2] = v.z;
  }
  return out;
}

/* — 2. brain: two folded hemispheres + cerebellum + stem — */
function brainShape(n: number): Shape {
  const out = new Float32Array(n * 3);
  // wiggly "sulci" pattern used to keep only points along folds
  const fold = (x: number, y: number, z: number) =>
    Math.sin(4.2 * x + 1.4 * Math.sin(3.1 * y)) *
    Math.sin(4.2 * y + 1.4 * Math.sin(3.1 * z)) *
    Math.sin(4.2 * z + 1.4 * Math.sin(3.1 * x));

  let i = 0;
  const push = (x: number, y: number, z: number) => {
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
    i++;
  };

  const cerebrum = Math.floor(n * 0.8);
  const cerebellum = Math.floor(n * 0.13);

  // cerebrum: x = front/back, y = up, z = left/right
  while (i < cerebrum) {
    const u = rand(0, Math.PI * 2);
    const w = Math.acos(rand(-1, 1));
    const dx = Math.sin(w) * Math.cos(u);
    let dy = Math.cos(w);
    const dz = Math.sin(w) * Math.sin(u);
    if (dy < -0.55) dy = -0.55 + (dy + 0.55) * 0.25; // flatter underside
    const shell = rand(0.9, 1.0);
    let x = dx * 2.1 * shell;
    const y = dy * 1.55 * shell + 0.25;
    let z = dz * 1.65 * shell;
    // temporal lobe bulge
    if (y < 0 && x > -0.4) x *= 1.05;
    // longitudinal fissure between the hemispheres
    if (Math.abs(z) < 0.12 && y > 0.2) z += Math.sign(z || 1) * 0.14;
    const f = fold(x * 1.1, y * 1.1, z * 1.1);
    if (Math.abs(f) > 0.2 && Math.random() > 0.08) continue;
    push(x, y, z);
  }
  // cerebellum: striated, back-bottom
  while (i < cerebrum + cerebellum) {
    const [ux, uy, uz] = randomInSphere(1);
    const len = Math.hypot(ux, uy, uz) || 1;
    const x = (ux / len) * 0.7 - 1.25;
    const y = (uy / len) * 0.42 - 0.95;
    const z = (uz / len) * 1.05;
    if (Math.abs(Math.sin(y * 28)) > 0.45) continue;
    push(x, y, z);
  }
  // brain stem
  while (i < n) {
    const t = Math.random();
    const a = rand(0, Math.PI * 2);
    const r = 0.22 * Math.sqrt(Math.random());
    push(-0.45 - t * 0.25 + Math.cos(a) * r, -0.7 - t * 1.05, Math.sin(a) * r);
  }
  return shuffleInPlace(out);
}

/* — 3. AI chip: die, "AI" mark, pins and circuit traces — */
function chipShape(n: number): Shape {
  const out = new Float32Array(n * 3);
  let i = 0;
  const push = (x: number, y: number, z: number) => {
    if (i >= n) return;
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = z;
    i++;
  };
  const S = 1.15; // half size of die

  // "AI" text sampled from an offscreen canvas
  const textPts: [number, number][] = [];
  if (typeof document !== "undefined") {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 160;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#fff";
      ctx.font = "900 128px Arial, Helvetica, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("AI", 128, 86);
      const data = ctx.getImageData(0, 0, 256, 160).data;
      for (let y = 0; y < 160; y += 2)
        for (let x = 0; x < 256; x += 2)
          if (data[(y * 256 + x) * 4 + 3] > 128) textPts.push([(x - 128) / 128, -(y - 80) / 128]);
    }
  }

  const budget = {
    text: Math.floor(n * 0.24),
    outline: Math.floor(n * 0.16),
    inner: Math.floor(n * 0.12),
    pins: Math.floor(n * 0.2),
    traces: Math.floor(n * 0.2),
  };

  // AI mark
  for (let k = 0; k < budget.text && textPts.length; k++) {
    const [x, y] = textPts[Math.floor(Math.random() * textPts.length)];
    push(x * 0.85 + gauss() * 0.01, y * 0.85 + gauss() * 0.01, rand(-0.06, 0.06));
  }
  // die outline (double border)
  for (let k = 0; k < budget.outline; k++) {
    const side = Math.floor(Math.random() * 4);
    const t = rand(-1, 1);
    const s = Math.random() < 0.6 ? S : S * 0.82;
    const [x, y] = side === 0 ? [t * s, s] : side === 1 ? [t * s, -s] : side === 2 ? [s, t * s] : [-s, t * s];
    push(x + gauss() * 0.012, y + gauss() * 0.012, rand(-0.08, 0.08));
  }
  // faint die fill
  for (let k = 0; k < budget.inner; k++) {
    push(rand(-S, S), rand(-S, S), rand(-0.12, -0.05));
  }
  // pins: 9 per side
  const pinsPerSide = 9;
  for (let k = 0; k < budget.pins; k++) {
    const side = Math.floor(Math.random() * 4);
    const p = Math.floor(Math.random() * pinsPerSide);
    const along = -S * 0.8 + (p / (pinsPerSide - 1)) * S * 1.6 + rand(-0.035, 0.035);
    const out1 = S + rand(0.04, 0.38);
    const [x, y] =
      side === 0 ? [along, out1] : side === 1 ? [along, -out1] : side === 2 ? [out1, along] : [-out1, along];
    push(x, y, rand(-0.05, 0.05));
  }
  // circuit traces: leave pins, run outward, bend 45°, end in a pad
  const traces: { pts: THREE.Vector2[] }[] = [];
  for (let side = 0; side < 4; side++) {
    for (let p = 0; p < pinsPerSide; p += 2) {
      const along = -S * 0.8 + (p / (pinsPerSide - 1)) * S * 1.6;
      const l1 = rand(0.25, 0.6);
      const bend = (p < pinsPerSide / 2 ? -1 : 1) * rand(0.2, 0.5);
      const rot = (x: number, y: number) =>
        side === 0
          ? new THREE.Vector2(x, y)
          : side === 1
          ? new THREE.Vector2(x, -y)
          : side === 2
          ? new THREE.Vector2(y, x)
          : new THREE.Vector2(-y, x);
      const a = rot(along, S + 0.38);
      const b = rot(along, S + 0.38 + l1);
      const c = rot(along + bend, S + 0.38 + l1 + Math.abs(bend));
      const d = rot(along + bend, S + 0.38 + l1 + Math.abs(bend) + rand(0.2, 0.5));
      traces.push({ pts: [a, b, c, d] });
    }
  }
  const v = new THREE.Vector2();
  for (let k = 0; k < budget.traces; k++) {
    const tr = traces[Math.floor(Math.random() * traces.length)];
    const seg = Math.floor(Math.random() * 3);
    v.lerpVectors(tr.pts[seg], tr.pts[seg + 1], Math.random());
    push(v.x + gauss() * 0.01, v.y + gauss() * 0.01, rand(-0.03, 0.03));
  }
  // pads at trace ends + ambient dust for the remainder
  while (i < n) {
    if (Math.random() < 0.55) {
      const tr = traces[Math.floor(Math.random() * traces.length)];
      const end = tr.pts[3];
      push(end.x + gauss() * 0.05, end.y + gauss() * 0.05, gauss() * 0.04);
    } else {
      const [x, y, z] = randomInSphere(3.2);
      push(x, y, z * 0.4);
    }
  }
  return shuffleInPlace(out);
}

const SHAPES: { build: (n: number) => Shape; scale: number; spin: boolean }[] = [
  { build: networkShape, scale: 1, spin: true },
  { build: brainShape, scale: 1.05, spin: true },
  { build: chipShape, scale: 1.25, spin: false },
];

const VERT = /* glsl */ `
  attribute vec3 aFrom;
  attribute vec3 aTo;
  attribute vec3 aDir;
  attribute float aRand;
  uniform float uProgress;
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uScaleFrom;
  uniform float uScaleTo;
  varying float vRand;
  varying float vBurst;

  float easeInOut(float t) {
    return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
  }

  void main() {
    float p = clamp(uProgress * 1.5 - aRand * 0.5, 0.0, 1.0);
    p = easeInOut(p);
    vec3 pos = mix(aFrom * uScaleFrom, aTo * uScaleTo, p);
    float burst = sin(p * 3.14159265);
    pos += aDir * burst * (0.7 + aRand * 0.9);
    // idle shimmer
    pos += 0.018 * vec3(
      sin(uTime * 1.3 + aRand * 40.0),
      cos(uTime * 1.1 + aRand * 25.0),
      sin(uTime * 0.9 + aRand * 60.0)
    );
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    float twinkle = 0.75 + 0.25 * sin(uTime * 2.5 + aRand * 80.0);
    gl_PointSize = uSize * (0.55 + aRand * 0.9) * twinkle * uPixelRatio * (1.0 / -mv.z);
    vRand = aRand;
    vBurst = burst;
  }
`;

const FRAG = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  varying float vRand;
  varying float vBurst;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.0, d);
    vec3 col = mix(uColorA, uColorB, smoothstep(0.2, 0.9, vRand));
    col = mix(col, uColorC, step(0.9, vRand) * 0.9);
    col += vBurst * 0.15;
    gl_FragColor = vec4(col, alpha);
  }
`;

export default function MorphParticles({ className = "" }: { className?: string }) {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmall = window.innerWidth < 768;
    const N = isSmall ? 5200 : 9500;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    const dpr = Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    el.appendChild(renderer.domElement);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 8.2);

    const shapes = SHAPES.map((s) => s.build(N));
    let current = 0;
    let next = 1;

    const geo = new THREE.BufferGeometry();
    const from = new THREE.BufferAttribute(shapes[current].slice(), 3);
    const to = new THREE.BufferAttribute(shapes[next].slice(), 3);
    const dirs = new Float32Array(N * 3);
    const rnds = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const [x, y, z] = randomInSphere(1);
      dirs[i * 3] = x;
      dirs[i * 3 + 1] = y;
      dirs[i * 3 + 2] = z;
      rnds[i] = Math.random();
    }
    geo.setAttribute("position", from); // bounding only
    geo.setAttribute("aFrom", from);
    geo.setAttribute("aTo", to);
    geo.setAttribute("aDir", new THREE.BufferAttribute(dirs, 3));
    geo.setAttribute("aRand", new THREE.BufferAttribute(rnds, 1));

    const uniforms = {
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uSize: { value: isSmall ? 30 : 34 },
      uPixelRatio: { value: dpr },
      uScaleFrom: { value: SHAPES[current].scale },
      uScaleTo: { value: SHAPES[next].scale },
      uColorA: { value: new THREE.Color("#c42552") },
      uColorB: { value: new THREE.Color("#f06a8c") },
      uColorC: { value: new THREE.Color("#f7c1cf") },
    };
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    const group = new THREE.Group();
    group.add(points);
    scene.add(group);

    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    // pointer parallax
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // timeline
    const HOLD = 4.2;
    const MORPH = 2.6;
    let phaseStart = 0;
    let morphing = false;
    let spinY = 0;
    let visible = true;

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0 });
    io.observe(el);

    const advance = () => {
      current = next;
      next = (next + 1) % shapes.length;
      (from.array as Float32Array).set(shapes[current]);
      (to.array as Float32Array).set(shapes[next]);
      from.needsUpdate = true;
      to.needsUpdate = true;
      uniforms.uScaleFrom.value = SHAPES[current].scale;
      uniforms.uScaleTo.value = SHAPES[next].scale;
      uniforms.uProgress.value = 0;
    };

    const clock = new THREE.Clock();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) {
        clock.getDelta();
        return;
      }
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      uniforms.uTime.value = t;

      if (!reduced) {
        const local = t - phaseStart;
        if (!morphing && local > HOLD) {
          morphing = true;
          phaseStart = t;
        } else if (morphing) {
          uniforms.uProgress.value = Math.min(local / MORPH, 1);
          if (local >= MORPH) {
            morphing = false;
            phaseStart = t;
            advance();
          }
        }
      }

      // rotation: spinning shapes turn continuously; the chip eases to face the viewer
      const target = morphing ? SHAPES[next] : SHAPES[current];
      if (target.spin) spinY += dt * 0.18;
      else spinY += (Math.round(spinY / (Math.PI * 2)) * Math.PI * 2 - spinY) * Math.min(dt * 2.2, 1);
      const sway = target.spin ? 0 : Math.sin(t * 0.6) * 0.22;

      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      group.rotation.y = spinY + sway + pointer.x * 0.25;
      group.rotation.x = 0.12 + pointer.y * 0.15 + (target.spin ? Math.sin(t * 0.25) * 0.08 : 0);

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
      io.disconnect();
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mount} className={className} aria-hidden />;
}
