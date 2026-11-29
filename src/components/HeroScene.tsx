"use client";

import { useEffect, useRef } from "react";

/**
 * Real-time 3D hero: an "intelligence core" with a field of particles orbiting it
 * and six agent nodes (the brand's square node) that send pulses to the core.
 * three.js is loaded only in the browser, after first paint. Rendering pauses when the
 * hero is off screen or the tab is hidden. With reduced motion, one still frame is drawn.
 */
export function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};

    const probe = document.createElement("canvas");
    const hasGL = !!(probe.getContext("webgl2") || probe.getContext("webgl"));
    if (!hasGL) {
      host.dataset.fallback = "1";
      return;
    }

    import("three").then((THREE) => {
      if (disposed) return;
      cleanup = start(THREE, host);
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <div ref={ref} className="hero-scene" aria-hidden="true" />;
}

type Three = typeof import("three");

function cssColor(THREE: Three, name: string, fallback: string) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return new THREE.Color(v || fallback);
}

function start(THREE: Three, host: HTMLDivElement) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = window.innerWidth < 768;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 1.75));
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0, 10);

  const world = new THREE.Group();
  scene.add(world);

  const warm = cssColor(THREE, "--accent", "#ffb36b");
  const cool = cssColor(THREE, "--signal", "#4d86ff");
  const uniforms = {
    uTime: { value: 0 },
    uWarm: { value: warm },
    uCool: { value: cool },
    uPixel: { value: renderer.getPixelRatio() },
  };

  /* ---------- core ---------- */
  const coreGeo = new THREE.IcosahedronGeometry(1.15, 5);
  const coreMat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying vec3 vN;
      varying vec3 vV;
      varying float vD;
      void main() {
        vec3 p = position;
        float d = sin(p.x * 3.1 + uTime * 0.9) * sin(p.y * 2.7 + uTime * 0.7) * sin(p.z * 2.3 + uTime * 0.8);
        p += normal * d * 0.09;
        vD = d;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uWarm;
      uniform vec3 uCool;
      varying vec3 vN;
      varying vec3 vV;
      varying float vD;
      void main() {
        float f = pow(1.0 - max(dot(vN, vV), 0.0), 2.2);
        vec3 col = mix(uCool * 0.35, uWarm, f);
        col += uWarm * smoothstep(0.2, 0.6, vD) * 0.35;
        float a = 0.18 + f * 0.85;
        gl_FragColor = vec4(col, a);
      }`,
  });
  const core = new THREE.Mesh(coreGeo, coreMat);
  world.add(core);

  const shellGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.75, 1));
  const shellMat = new THREE.LineBasicMaterial({ color: warm, transparent: true, opacity: 0.18 });
  const shell = new THREE.LineSegments(shellGeo, shellMat);
  world.add(shell);

  /* ---------- particle field ---------- */
  const N = small ? 1400 : 2800;
  const pos = new Float32Array(N * 3);
  const seed = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const r = 2.1 + Math.pow(Math.random(), 0.7) * 4.6;
    const a = Math.random() * Math.PI * 2;
    const y = (Math.random() - 0.5) * (0.4 + r * 0.22);
    pos[i * 3] = r; // radius
    pos[i * 3 + 1] = y;
    pos[i * 3 + 2] = a; // angle
    seed[i] = Math.random();
  }
  const fieldGeo = new THREE.BufferGeometry();
  fieldGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  fieldGeo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
  const fieldMat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uPixel;
      attribute float aSeed;
      varying float vSeed;
      varying float vFade;
      void main() {
        float r = position.x;
        float a = position.z + uTime * (0.18 / (r * 0.55)) * (0.6 + aSeed);
        float y = position.y + sin(uTime * 0.6 + aSeed * 6.283) * 0.08;
        vec3 p = vec3(cos(a) * r, y, sin(a) * r);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float s = mix(1.2, 3.4, aSeed * aSeed);
        gl_PointSize = s * uPixel * (9.0 / -mv.z);
        vSeed = aSeed;
        vFade = smoothstep(6.8, 2.2, r);
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uWarm;
      uniform vec3 uCool;
      varying float vSeed;
      varying float vFade;
      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        if (d > 0.5) discard;
        float glow = smoothstep(0.5, 0.0, d);
        vec3 col = vSeed > 0.82 ? uWarm : uCool;
        gl_FragColor = vec4(col, glow * (0.25 + vFade * 0.55));
      }`,
  });
  const field = new THREE.Points(fieldGeo, fieldMat);
  field.rotation.x = 0.32;
  world.add(field);

  /* ---------- agents: square nodes on tilted orbits ---------- */
  const AGENTS = 6;
  const agents: { mesh: InstanceType<Three["Mesh"]>; r: number; tilt: number; speed: number; phase: number }[] = [];
  const boxGeo = new THREE.BoxGeometry(0.17, 0.17, 0.17);
  const warmMat = new THREE.MeshBasicMaterial({ color: warm });
  const coolMat = new THREE.MeshBasicMaterial({ color: cool });
  for (let i = 0; i < AGENTS; i++) {
    const mesh = new THREE.Mesh(boxGeo, i % 3 === 0 ? warmMat : coolMat);
    world.add(mesh);
    agents.push({ mesh, r: 2.5 + (i % 3) * 0.55, tilt: -0.7 + (i / AGENTS) * 1.4, speed: 0.22 + (i % 2) * 0.1, phase: (i / AGENTS) * Math.PI * 2 });
  }
  const linkPos = new Float32Array(AGENTS * 6);
  const linkGeo = new THREE.BufferGeometry();
  linkGeo.setAttribute("position", new THREE.BufferAttribute(linkPos, 3));
  const linkMat = new THREE.LineBasicMaterial({ color: cool, transparent: true, opacity: 0.28 });
  const links = new THREE.LineSegments(linkGeo, linkMat);
  world.add(links);

  const pulsePos = new Float32Array(AGENTS * 3);
  const pulseGeo = new THREE.BufferGeometry();
  pulseGeo.setAttribute("position", new THREE.BufferAttribute(pulsePos, 3));
  const pulseMat = new THREE.PointsMaterial({ color: warm, size: 0.09, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
  const pulses = new THREE.Points(pulseGeo, pulseMat);
  world.add(pulses);

  /* ---------- layout, input, scroll ---------- */
  const target = { x: 0, y: 0 };
  const look = { x: 0, y: 0 };
  let scrollP = 0;

  const layout = () => {
    const w = host.clientWidth || window.innerWidth;
    const h = host.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const wide = w >= 1024;
    world.position.set(wide ? 2.9 : 0.6, wide ? 0.9 : 2.5, 0);
    const s = wide ? 1 : w < 480 ? 0.62 : 0.8;
    world.scale.setScalar(s);
  };
  layout();
  const ro = new ResizeObserver(layout);
  ro.observe(host);

  const onMove = (e: PointerEvent) => {
    target.x = (e.clientX / window.innerWidth - 0.5) * 2;
    target.y = (e.clientY / window.innerHeight - 0.5) * 2;
  };
  const onScroll = () => {
    scrollP = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.9)));
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const themeObs = new MutationObserver(() => {
    const w = cssColor(THREE, "--accent", "#ffb36b");
    const c = cssColor(THREE, "--signal", "#4d86ff");
    uniforms.uWarm.value.copy(w);
    uniforms.uCool.value.copy(c);
    shellMat.color.copy(w);
    warmMat.color.copy(w);
    pulseMat.color.copy(w);
    coolMat.color.copy(c);
    linkMat.color.copy(c);
    if (reduced) frame(4);
  });
  themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  const tmp = new THREE.Vector3();
  const xAxis = new THREE.Vector3(1, 0, 0);
  const frame = (t: number) => {
    uniforms.uTime.value = t;
    look.x += (target.x - look.x) * 0.04;
    look.y += (target.y - look.y) * 0.04;

    world.rotation.y = t * 0.06 + look.x * 0.35 + scrollP * 0.9;
    world.rotation.x = look.y * 0.18 + scrollP * 0.35;
    core.rotation.y = -t * 0.12;
    shell.rotation.y = t * 0.08;
    shell.rotation.z = t * 0.03;
    camera.position.z = 10 + scrollP * 5;
    camera.position.y = scrollP * -1.2;

    for (let i = 0; i < AGENTS; i++) {
      const a = agents[i];
      const ang = a.phase + t * a.speed;
      tmp.set(Math.cos(ang) * a.r, Math.sin(ang * 1.3) * 0.35, Math.sin(ang) * a.r);
      tmp.applyAxisAngle(xAxis, a.tilt);
      a.mesh.position.copy(tmp);
      a.mesh.rotation.set(t * 0.8 + i, t * 0.6, 0);
      linkPos.set([0, 0, 0, tmp.x, tmp.y, tmp.z], i * 6);
      const k = (t * 0.45 + i / AGENTS) % 1; // pulse travels from agent to core
      pulsePos.set([tmp.x * (1 - k), tmp.y * (1 - k), tmp.z * (1 - k)], i * 3);
    }
    linkGeo.attributes.position.needsUpdate = true;
    pulseGeo.attributes.position.needsUpdate = true;
    renderer.render(scene, camera);
  };

  let raf = 0;
  let running = false;
  let visible = true;
  // Scene time keeps counting only while playing, so pausing off-screen never makes it jump.
  let elapsed = 0;
  let last = 0;
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    elapsed += Math.min(now - last, 100) / 1000;
    last = now;
    frame(elapsed);
  };
  const play = () => {
    if (running || reduced || !visible || document.hidden) return;
    running = true;
    last = performance.now();
    raf = requestAnimationFrame(loop);
  };
  const pause = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) play();
    else pause();
  });
  io.observe(host);
  const onVis = () => (document.hidden ? pause() : play());
  document.addEventListener("visibilitychange", onVis);

  if (reduced) frame(4);
  else play();
  requestAnimationFrame(() => host.classList.add("is-live"));

  return () => {
    pause();
    io.disconnect();
    ro.disconnect();
    themeObs.disconnect();
    document.removeEventListener("visibilitychange", onVis);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("scroll", onScroll);
    [coreGeo, shellGeo, fieldGeo, boxGeo, linkGeo, pulseGeo].forEach((g) => g.dispose());
    [coreMat, shellMat, fieldMat, warmMat, coolMat, linkMat, pulseMat].forEach((m) => m.dispose());
    renderer.dispose();
    renderer.domElement.remove();
  };
}
