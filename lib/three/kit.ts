/* Shared building blocks for the procedural 3D scenes: materials, boxes,
   cabinets with working doors and drawers, labels and dimension lines.
   Everything is simple box geometry; no models or textures. */
import * as THREE from "three";

export const C = {
  brown: 0xc29266,
  brownDark: 0x926e4d,
  darkest: 0x443324,
  navy: 0x031a44,
  gold: 0xc18e36,
  carcass: 0xf3e9df,
  cream: 0xf9f4f0,
  tint: 0xecddd0,
  wall: 0xfbf8f5,
  floor: 0xe3d2c1,
  counter: 0x5a4532,
  glass: 0xdfe9ef,
  steel: 0xb9b5b0,
};

export const clamp01 = (t: number) => Math.min(1, Math.max(0, t));
export const outCubic = (t: number) => 1 - Math.pow(1 - t, 3);
export const inCubic = (t: number) => t * t * t;
export const inOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
/** Progress 0..1 of a time window. */
export const seg = (t: number, start: number, dur: number) => clamp01((t - start) / dur);
/** Up, hold, down: 0 → 1 → 0 over [a, b] … [c, d]. */
export const pulse = (t: number, a: number, b: number, c: number, d: number) => (t < c ? seg(t, a, b - a) : 1 - seg(t, c, d - c));

type BoxOpts = { x?: number; y?: number; z?: number; edges?: boolean; shadow?: boolean; opts?: THREE.MeshStandardMaterialParameters };

export type Cabinet = {
  group: THREE.Group;
  /** 0 = closed, 1 = doors open / drawers out. */
  open: (k: number) => void;
};

export type Dimension = {
  group: THREE.Group;
  /** k: draw progress 0..1, alpha: overall fade 0..1. */
  set: (k: number, alpha?: number) => void;
};

/** Sets opacity on every material under obj (respecting per-object maxOpacity). */
export function setOpacity(obj: THREE.Object3D, o: number) {
  obj.traverse((n) => {
    const m = (n as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
    if (!m || Array.isArray(m)) return;
    const max = (n.userData.maxOpacity as number | undefined) ?? 1;
    m.opacity = o * max;
    // Fully opaque objects render as opaque (correct depth sorting); fading ones as transparent.
    m.transparent = m.opacity < 0.999 || (m as THREE.MeshBasicMaterial).depthWrite === false;
    n.visible = o > 0.001;
  });
}

export function box(w: number, h: number, d: number, color: number, { x = 0, y = 0, z = 0, edges = true, shadow = true, opts }: BoxOpts = {}) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color, roughness: 0.78, metalness: 0, transparent: true, ...opts }));
  m.position.set(x, y, z);
  m.castShadow = shadow;
  m.receiveShadow = true;
  if (edges) {
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: C.darkest, transparent: true, opacity: 0.22 }));
    e.userData.maxOpacity = 0.22;
    m.add(e);
  }
  return m;
}

/** A cabinet whose doors swing on real hinges and whose drawers slide out. */
export function cabinet({ w = 0.6, h, d, doors = 1, drawers = 0, plinth = 0 }: { w?: number; h: number; d: number; doors?: number; drawers?: number; plinth?: number }): Cabinet {
  const g = new THREE.Group();
  if (plinth) g.add(box(w - 0.04, plinth, d - 0.06, C.darkest, { y: plinth / 2, z: -0.03, edges: false }));
  const body = h - plinth;
  g.add(box(w, body, d, C.carcass, { y: plinth + body / 2 }));
  const gap = 0.012;
  const fz = d / 2 + 0.011;
  const hinges: { pivot: THREE.Group; sign: number }[] = [];
  const slides: { obj: THREE.Group; z0: number; i: number }[] = [];

  // Drawers stacked at the bottom, doors above them.
  const drawerH = drawers ? Math.min(0.2, (body - gap) / (drawers + (doors ? 2 : 0))) : 0;
  for (let i = 0; i < drawers; i++) {
    const y = plinth + gap + drawerH / 2 + i * (drawerH + gap);
    const dr = new THREE.Group();
    dr.position.set(0, y, fz);
    dr.add(box(w - gap * 2, drawerH, 0.02, C.brown));
    dr.add(box(w * 0.36, 0.018, 0.02, C.darkest, { y: drawerH * 0.2, z: 0.02, edges: false }));
    // the drawer box behind the front, visible when pulled out
    dr.add(box(w - 0.08, drawerH * 0.7, d * 0.8, C.tint, { z: -d * 0.4, y: -drawerH * 0.1 }));
    g.add(dr);
    slides.push({ obj: dr, z0: fz, i });
  }
  if (doors) {
    const y0 = plinth + gap + drawers * (drawerH + gap);
    const dh = h - y0 - gap;
    const dw = (w - gap * (doors + 1)) / doors;
    for (let i = 0; i < doors; i++) {
      const leftHinge = doors === 1 || i === 0;
      const xEdge = leftHinge ? -w / 2 + gap + i * (dw + gap) : -w / 2 + gap + (i + 1) * (dw + gap) - gap;
      const pivot = new THREE.Group();
      pivot.position.set(xEdge, y0 + dh / 2, fz);
      const dx = leftHinge ? dw / 2 : -dw / 2;
      pivot.add(box(dw, dh, 0.02, C.brown, { x: dx }));
      const hx = leftHinge ? dw - 0.06 : -dw + 0.06;
      pivot.add(box(0.018, Math.min(0.22, dh * 0.25), 0.02, C.darkest, { x: hx, y: dh * (h > 1.2 ? 0 : 0.2), z: 0.02, edges: false }));
      g.add(pivot);
      hinges.push({ pivot, sign: leftHinge ? -1 : 1 });
    }
  }
  return {
    group: g,
    open(k) {
      hinges.forEach(({ pivot, sign }) => (pivot.rotation.y = sign * outCubic(k) * 1.35));
      slides.forEach(({ obj, z0, i }) => (obj.position.z = z0 + outCubic(clamp01(k * 1.4 - i * 0.2)) * d * 0.55));
    },
  };
}

/** Rounded pill label rendered to a sprite. */
export function label(text: string, { width = 200, accent = false, scale = 1 }: { width?: number; accent?: boolean; scale?: number } = {}) {
  const s = 2;
  const cvs = document.createElement("canvas");
  cvs.width = width * s;
  cvs.height = 64 * s;
  const ctx = cvs.getContext("2d")!;
  ctx.scale(s, s);
  ctx.fillStyle = accent ? "#926E4D" : "#ffffff";
  ctx.strokeStyle = accent ? "#926E4D" : "#ECDDD0";
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(6, 10, width - 12, 44, 22);
  else ctx.rect(6, 10, width - 12, 44);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = accent ? "#ffffff" : "#443324";
  ctx.font = "600 22px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, width / 2, 33);
  const tex = new THREE.CanvasTexture(cvs);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0, depthTest: false }));
  sp.scale.set((width / 200) * 0.95 * scale, 0.304 * scale, 1);
  sp.renderOrder = 10;
  return sp;
}

/** A measuring line with end ticks, arrow heads and a value label. */
export function dimension(a: THREE.Vector3, b: THREE.Vector3, text: string, tickDir: THREE.Vector3): Dimension {
  const g = new THREE.Group();
  const lineMat = new THREE.LineBasicMaterial({ color: C.brownDark, transparent: true, opacity: 0, depthTest: false });
  const geo = new THREE.BufferGeometry().setFromPoints([a.clone(), a.clone()]);
  const line = new THREE.Line(geo, lineMat);
  line.renderOrder = 9;
  g.add(line);
  const tick = (p: THREE.Vector3) => {
    const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints([p.clone().addScaledVector(tickDir, -0.07), p.clone().addScaledVector(tickDir, 0.07)]), lineMat);
    l.renderOrder = 9;
    return l;
  };
  const dir = b.clone().sub(a).normalize();
  const coneMat = new THREE.MeshBasicMaterial({ color: C.brownDark, transparent: true, opacity: 0, depthTest: false });
  const cone = (p: THREE.Vector3, d: THREE.Vector3) => {
    const c = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 12), coneMat);
    c.position.copy(p).addScaledVector(d, -0.045);
    c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
    c.renderOrder = 9;
    return c;
  };
  const t2 = tick(b);
  const c2 = cone(b, dir);
  g.add(tick(a), t2, cone(a, dir.clone().negate()), c2);
  const lab = label(text);
  lab.position.copy(a).lerp(b, 0.5).addScaledVector(tickDir, 0.2);
  g.add(lab);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const tip = new THREE.Vector3();
  return {
    group: g,
    set(k, alpha = 1) {
      tip.copy(a).lerp(b, inOut(k));
      pos.setXYZ(1, tip.x, tip.y, tip.z);
      pos.needsUpdate = true;
      lineMat.opacity = Math.min(1, k * 4) * 0.95 * alpha;
      coneMat.opacity = lineMat.opacity;
      t2.visible = c2.visible = k >= 1;
      lab.material.opacity = clamp01((k - 0.7) / 0.3) * alpha;
      g.visible = k > 0 && alpha > 0;
    },
  };
}

/** Translucent vertical "LiDAR" sweep plane (spans depth d and height h) with a bright leading edge. */
export function sweepPlane(d: number, h: number) {
  const g = new THREE.Group();
  const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(d, h),
    new THREE.MeshBasicMaterial({ color: C.brown, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })
  );
  plane.rotation.y = Math.PI / 2;
  plane.userData.maxOpacity = 0.18;
  plane.renderOrder = 5;
  const edge = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.PlaneGeometry(d, h)),
    new THREE.LineBasicMaterial({ color: C.brownDark, transparent: true, opacity: 0 })
  );
  edge.rotation.y = Math.PI / 2;
  edge.userData.maxOpacity = 0.9;
  g.add(plane, edge);
  g.position.y = h / 2;
  return g;
}
