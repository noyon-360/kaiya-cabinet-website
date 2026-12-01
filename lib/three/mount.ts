/* Mounts a procedural scene into a stage element and runs it.
   - pixel ratio capped at 2
   - renders only while the stage is on screen and the tab is visible
   - mouse parallax (desktop), scroll-linked turn (touch), drag to rotate (both)
   - returns a cleanup function that frees all GPU resources */
import * as THREE from "three";

export type SceneDef = {
  camera: { pos: [number, number, number]; look: [number, number, number]; fov?: number };
  /** Slow automatic left-right turn, in radians either side. */
  sway?: number;
  /** Builds the scene into root; returns a per-frame update (t = ms of running time). */
  build: (root: THREE.Group, scene: THREE.Scene) => (t: number) => void;
};

export function mountScene(stage: HTMLElement, def: SceneDef, onReady: () => void, onLost: () => void): () => void {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  stage.appendChild(canvas);

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  } catch {
    canvas.remove();
    return () => {};
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(def.camera.fov ?? 30, 1, 0.1, 100);
  const CAM = new THREE.Vector3(...def.camera.pos);
  const LOOK = new THREE.Vector3(...def.camera.look);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xe8d6c4, 1.9));
  const sun = new THREE.DirectionalLight(0xfff4e8, 2.2);
  sun.position.set(4, 7, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 25 });
  sun.shadow.bias = -0.0008;
  sun.shadow.radius = 4;
  scene.add(sun);

  const root = new THREE.Group();
  scene.add(root);
  const update = def.build(root, scene);

  /* ---------- Size ---------- */
  let camDist = 1;
  const resize = () => {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camDist = Math.min(camera.aspect < 1.05 ? 1.05 / camera.aspect : 1, 1.5);
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(stage);
  resize();

  /* ---------- Input ---------- */
  const touch = window.matchMedia("(hover: none)").matches;
  const target = { x: 0, y: 0 };
  const cur = { x: 0, y: 0 };
  let drag = 0, dragTarget = 0, dragging = false, lastX = 0;

  const onPointer = (e: PointerEvent) => {
    target.x = (e.clientX / window.innerWidth) * 2 - 1;
    target.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  const onScroll = () => {
    const r = stage.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, 1 - r.bottom / (window.innerHeight + r.height)));
    target.x = (p - 0.3) * 2.2;
    target.y = (p - 0.3) * 1.2;
  };
  const onDown = (e: PointerEvent) => {
    dragging = true;
    lastX = e.clientX;
    canvas.setPointerCapture(e.pointerId);
    stage.classList.add("is-dragging");
  };
  const onDrag = (e: PointerEvent) => {
    if (!dragging) return;
    dragTarget = Math.max(-1.3, Math.min(1.3, dragTarget + (e.clientX - lastX) * 0.008));
    lastX = e.clientX;
  };
  const onUp = () => {
    dragging = false;
    stage.classList.remove("is-dragging");
  };
  canvas.style.touchAction = "pan-y"; // vertical swipes still scroll the page
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onDrag);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);
  if (touch) {
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  } else {
    window.addEventListener("pointermove", onPointer, { passive: true });
  }

  /* ---------- Loop ---------- */
  const sway = def.sway ?? 0.4;
  let running = false, raf = 0, start = 0, last = 0, inView = true;

  const frame = () => {
    raf = 0;
    if (!running) return;
    const t = performance.now() - start;
    const dt = Math.min(50, t - last);
    last = t;

    update(t);

    const k = 1 - Math.pow(0.001, dt / 1000);
    cur.x += (target.x - cur.x) * k;
    cur.y += (target.y - cur.y) * k;
    if (!dragging) dragTarget *= Math.pow(0.5, dt / 2500); // drift back to the default view
    drag += (dragTarget - drag) * Math.min(1, k * 2);
    root.rotation.y = Math.sin((t / 1000) * 0.26) * sway + cur.x * 0.3 + drag;
    root.rotation.x = cur.y * 0.07;

    camera.position.copy(CAM).sub(LOOK).multiplyScalar(camDist).add(LOOK);
    camera.lookAt(LOOK);
    renderer.render(scene, camera);
    raf = requestAnimationFrame(frame);
  };

  const play = () => {
    if (running || !inView || document.hidden) return;
    running = true;
    start = start ? performance.now() - last : performance.now();
    raf = requestAnimationFrame(frame);
  };
  const pause = () => {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  };

  const io = new IntersectionObserver((entries) => {
    inView = entries[0].isIntersecting;
    if (inView) play();
    else pause();
  });
  io.observe(stage);
  const onVisibility = () => (document.hidden ? pause() : play());
  document.addEventListener("visibilitychange", onVisibility);
  const onContextLost = (e: Event) => {
    e.preventDefault();
    pause();
    onLost();
  };
  canvas.addEventListener("webglcontextlost", onContextLost);

  play();
  requestAnimationFrame(onReady);

  return () => {
    pause();
    io.disconnect();
    ro.disconnect();
    window.removeEventListener("pointermove", onPointer);
    window.removeEventListener("scroll", onScroll);
    document.removeEventListener("visibilitychange", onVisibility);
    canvas.removeEventListener("webglcontextlost", onContextLost);
    canvas.removeEventListener("pointerdown", onDown);
    canvas.removeEventListener("pointermove", onDrag);
    canvas.removeEventListener("pointerup", onUp);
    canvas.removeEventListener("pointercancel", onUp);
    scene.traverse((n) => {
      const mesh = n as THREE.Mesh;
      mesh.geometry?.dispose();
      const m = mesh.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(m)) m.forEach((x) => x.dispose());
      else if (m) {
        (m as THREE.SpriteMaterial).map?.dispose();
        m.dispose();
      }
    });
    renderer.dispose();
    canvas.remove();
  };
}
