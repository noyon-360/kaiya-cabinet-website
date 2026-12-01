/* The three looping 3D scenes used on the site.
   kitchen: home hero. A LiDAR sweep scans the room, cabinets assemble,
            measuring lines draw, a cabinet opens; loops.
   catalog: features hero. Base, Wall, Tall and Island cabinets take turns on a
            turntable, opening their doors and drawers.
   scan:    how-it-works hero. A wireframe room is scanned; walls, a window,
            a door and a sink are detected and labelled; width, depth and
            height are measured; loops. */
import * as THREE from "three";
import type { SceneDef } from "./mount";
import { C, box, cabinet, clamp01, dimension, inCubic, inOut, label, outCubic, pulse, seg, setOpacity, sweepPlane, type Cabinet } from "./kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/* ===================================================================== */
const kitchen: SceneDef = {
  camera: { pos: [5.6, 3.9, 7.2], look: [-0.3, 0.95, -0.4] },
  sway: 0.42,
  build(root) {
    const CYCLE = 16000;
    const W = 4.2, D = 3.0, H = 2.6;
    const BACK_Z = -D / 2, LEFT_X = -W / 2;

    // Room (appears once, stays).
    const room = new THREE.Group();
    room.add(box(W, 0.06, D, C.floor, { y: -0.03, edges: false, shadow: false }));
    room.add(box(W, H, 0.08, C.wall, { y: H / 2, z: BACK_Z - 0.04, edges: false }));
    room.add(box(0.08, H, D, C.wall, { x: LEFT_X - 0.04, y: H / 2, edges: false }));
    room.add(box(0.9, 0.85, 0.03, C.glass, { x: -0.6, y: 1.72, z: BACK_Z + 0.015, opts: { roughness: 0.2 } }));
    room.add(box(0.06, 0.85, 0.05, C.tint, { x: -0.6, y: 1.72, z: BACK_Z + 0.03, edges: false }));
    room.add(box(0.03, 2.05, 0.9, C.tint, { x: LEFT_X + 0.015, y: 1.025, z: 0.85 }));
    root.add(room);

    const sweep = sweepPlane(D, H);
    root.add(sweep);

    type Part = { obj: THREE.Object3D; delay: number; from: THREE.Vector3; to: THREE.Vector3; i: number };
    const parts: Part[] = [];
    const add = (obj: THREE.Object3D, delay: number, offset: THREE.Vector3) => {
      const to = obj.position.clone();
      parts.push({ obj, delay, from: to.clone().add(offset), to, i: parts.length });
      root.add(obj);
    };

    const UNIT = 0.6, BASE_H = 0.86, BASE_D = 0.58;
    const baseZ = BACK_Z + BASE_D / 2;
    let t = 1500;
    const openers: Cabinet[] = [];
    [-1.8, -1.2, -0.6, 0.0, 0.6].forEach((x, i) => {
      const c = cabinet({ h: BASE_H, d: BASE_D, plinth: 0.1, doors: i === 1 || i === 4 ? 0 : 1, drawers: i === 1 || i === 4 ? 3 : 0 });
      c.group.position.set(x, 0, baseZ);
      add(c.group, t, V(0, 0.25, 1.1));
      if (i === 1) openers.push(c);
      t += 140;
    });
    const tall = cabinet({ h: 2.17, d: BASE_D });
    tall.group.position.set(1.2, 0, baseZ);
    add(tall.group, t, V(0, 0, 1.2));
    openers.push(tall);
    t += 200;

    const counter = new THREE.Group();
    counter.add(box(UNIT * 5 + 0.02, 0.04, BASE_D + 0.04, C.counter, { y: 0.02 }));
    counter.add(box(0.5, 0.012, 0.36, C.steel, { x: -0.3, y: 0.042, z: 0.02, opts: { metalness: 0.5, roughness: 0.35 } }));
    counter.position.set(-0.3, BASE_H, BACK_Z + (BASE_D + 0.04) / 2);
    add(counter, t, V(0, 0.7, 0));
    t += 220;

    const WALL_D = 0.33;
    [-1.8, -1.2, 0.0, 0.6].forEach((x) => {
      const c = cabinet({ h: 0.72, d: WALL_D });
      c.group.position.set(x, 1.45, BACK_Z + WALL_D / 2);
      add(c.group, t, V(0, 0.6, 0.3));
      t += 140;
    });
    const DIMS_AT = t + 400;

    const frontZ = BACK_Z + BASE_D + 0.3;
    const d1 = dimension(V(-2.1, BASE_H + 0.1, frontZ), V(0.9, BASE_H + 0.1, frontZ), "3000 mm", V(0, 1, 0));
    const d2 = dimension(V(1.62, 0, baseZ + BASE_D / 2 + 0.05), V(1.62, 2.17, baseZ + BASE_D / 2 + 0.05), "2170 mm", V(1, 0, 0));
    root.add(d1.group, d2.group);

    const lift = new THREE.Vector3();
    return (time) => {
      const tc = time % CYCLE;
      setOpacity(room, outCubic(seg(time, 0, 900)));

      const ks = seg(tc, 0, 1700);
      sweep.position.x = LEFT_X + W * inOut(ks);
      setOpacity(sweep, Math.sin(Math.PI * ks));

      for (const p of parts) {
        const kin = seg(tc, p.delay, 620);
        const kout = seg(tc, 14400 + p.i * 40, 600);
        p.obj.position.lerpVectors(p.from, p.to, outCubic(kin)).add(lift.set(0, inCubic(kout) * 0.5, 0));
        setOpacity(p.obj, kin * (1 - kout));
      }
      // Show it's a real 3D model: open the drawers and the tall cabinet for a moment.
      const open = pulse(tc, 7200, 8000, 9600, 10400);
      openers.forEach((c) => c.open(open));

      const fade = 1 - seg(tc, 14200, 500);
      d1.set(seg(tc, DIMS_AT, 1000), fade);
      d2.set(seg(tc, DIMS_AT + 500, 1000), fade);
    };
  },
};

/* ===================================================================== */
const catalog: SceneDef = {
  camera: { pos: [2.9, 2.15, 3.9], look: [0, 1.0, 0] },
  sway: 0.25,
  build(root) {
    const SLOT = 3800;

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.ShadowMaterial({ opacity: 0.12 }));
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    root.add(ground);

    const table = new THREE.Mesh(
      new THREE.CylinderGeometry(1.0, 1.05, 0.08, 64),
      new THREE.MeshStandardMaterial({ color: C.tint, roughness: 0.6 })
    );
    table.position.y = 0.04;
    table.receiveShadow = true;
    root.add(table);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.012, 8, 96), new THREE.MeshBasicMaterial({ color: C.brown }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.081;
    root.add(ring);

    const spinner = new THREE.Group();
    spinner.position.y = 0.08;
    root.add(spinner);

    type Item = { group: THREE.Group; cab: Cabinet; tag: THREE.Sprite };
    const make = (name: string, cab: Cabinet, height: number, extra?: (g: THREE.Group) => void): Item => {
      const g = new THREE.Group();
      g.add(cab.group);
      extra?.(g);
      spinner.add(g);
      const tag = label(name, { width: 230, accent: true });
      tag.position.set(0, Math.min(height + 0.4, 2.3), 0);
      root.add(tag);
      return { group: g, cab, tag };
    };

    const items: Item[] = [
      make("Base cabinet", cabinet({ w: 0.8, h: 0.86, d: 0.58, plinth: 0.1, doors: 2, drawers: 1 }), 0.95, (g) =>
        g.add(box(0.84, 0.04, 0.62, C.counter, { y: 0.88 }))
      ),
      (() => {
        const c = cabinet({ w: 0.8, h: 0.72, d: 0.33, doors: 2 });
        c.group.position.y = 0.35;
        return make("Wall cabinet", c, 1.1);
      })(),
      make("Tall cabinet", cabinet({ w: 0.55, h: 1.7, d: 0.55, plinth: 0.1, doors: 1 }), 1.75),
      make("Island", cabinet({ w: 1.2, h: 0.86, d: 0.7, plinth: 0.1, doors: 0, drawers: 3 }), 0.95, (g) =>
        g.add(box(1.35, 0.04, 0.95, C.counter, { y: 0.88, z: -0.05 }))
      ),
    ];
    const CYCLE = SLOT * items.length;

    return (time) => {
      spinner.rotation.y = (time / 1000) * 0.55;
      const tc = time % CYCLE;
      items.forEach((it, i) => {
        const s = tc - i * SLOT;
        const kin = seg(s, 0, 650);
        const kout = seg(s, SLOT - 600, 550);
        const vis = s >= 0 && s < SLOT ? outCubic(kin) * (1 - kout) : 0;
        const sc = 0.85 + 0.15 * outCubic(kin);
        it.group.scale.setScalar(sc);
        it.group.position.y = -0.25 * (1 - outCubic(kin)) + 0.3 * inCubic(kout);
        setOpacity(it.group, vis);
        it.tag.material.opacity = vis;
        it.tag.visible = vis > 0.01;
        it.cab.open(s >= 0 && s < SLOT ? pulse(s, 1100, 1750, 2500, 3100) : 0);
      });
    };
  },
};

/* ===================================================================== */
const scan: SceneDef = {
  camera: { pos: [6.0, 4.3, 7.8], look: [-0.1, 0.9, -0.2] },
  sway: 0.38,
  build(root) {
    const CYCLE = 12000;
    const W = 4.2, D = 3.0, H = 2.5;
    const L = -W / 2, R = W / 2, B = -D / 2, F = D / 2;
    const SWEEP = 2400;
    const sweepAt = (x: number) => 200 + ((x - L) / W) * (SWEEP - 400); // when the sweep passes x

    // Floor + grid + wireframe room (appear once, stay).
    const base = new THREE.Group();
    base.add(box(W, 0.04, D, C.cream, { y: -0.02, edges: false, shadow: false }));
    const grid = new THREE.GridHelper(W, 14, C.tint, C.tint);
    grid.scale.z = D / W;
    grid.position.y = 0.002;
    (grid.material as THREE.Material).transparent = true;
    base.add(grid);
    const wire = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(W, H, D)), new THREE.LineBasicMaterial({ color: C.brownDark, transparent: true }));
    wire.position.y = H / 2;
    wire.userData.maxOpacity = 0.55;
    base.add(wire);
    root.add(base);

    // Wall fills reveal as they are scanned.
    const wallMat = () => new THREE.MeshStandardMaterial({ color: C.wall, transparent: true, opacity: 0, side: THREE.DoubleSide, roughness: 0.9 });
    const back = new THREE.Mesh(new THREE.PlaneGeometry(W, H), wallMat());
    back.position.set(0, H / 2, B);
    back.receiveShadow = true;
    back.userData.maxOpacity = 0.85;
    const left = new THREE.Mesh(new THREE.PlaneGeometry(D, H), wallMat());
    left.rotation.y = Math.PI / 2;
    left.position.set(L, H / 2, 0);
    left.receiveShadow = true;
    left.userData.maxOpacity = 0.85;
    root.add(back, left);

    const sweep = sweepPlane(D, H);
    root.add(sweep);

    // Detected features: a highlighted shape + a label that pops in.
    type Feature = { obj: THREE.Object3D; tag: THREE.Sprite; at: number; tagPos: THREE.Vector3 };
    const features: Feature[] = [];
    const feature = (name: string, obj: THREE.Object3D, x: number, tagPos: THREE.Vector3) => {
      const tag = label(name, { width: 150, accent: true, scale: 0.9 });
      tag.position.copy(tagPos);
      root.add(obj, tag);
      features.push({ obj, tag, at: sweepAt(x), tagPos });
    };
    const highlight = (w: number, h: number, d: number, color: number) => {
      const g = new THREE.Group();
      const fill = box(w, h, d, color, { edges: false, shadow: false });
      fill.userData.maxOpacity = 0.55;
      const line = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d)), new THREE.LineBasicMaterial({ color: C.brownDark, transparent: true }));
      g.add(fill, line);
      return g;
    };

    const door = highlight(0.04, 2.0, 0.9, C.brown);
    door.position.set(L + 0.02, 1.0, 0.7);
    feature("Door", door, L, V(L + 0.05, 2.3, 0.7));

    const win = highlight(1.1, 0.9, 0.04, C.glass);
    win.position.set(-0.5, 1.55, B + 0.02);
    feature("Window", win, -0.5, V(-0.5, 2.25, B + 0.1));

    const sink = new THREE.Group();
    sink.add(box(0.9, 0.86, 0.6, C.carcass, { y: 0.43 }));
    sink.add(box(0.92, 0.04, 0.62, C.counter, { y: 0.88 }));
    sink.add(box(0.5, 0.012, 0.36, C.steel, { y: 0.906, opts: { metalness: 0.5, roughness: 0.35 } }));
    sink.position.set(1.0, 0, B + 0.3);
    feature("Sink", sink, 1.0, V(1.0, 1.3, B + 0.35));

    const wallTag = label("Wall", { width: 120, accent: true, scale: 0.9 });
    wallTag.position.set(1.6, 2.15, B + 0.05);
    root.add(wallTag);

    const d1 = dimension(V(L, 0.02, F + 0.3), V(R, 0.02, F + 0.3), "4200 mm", V(0, 0, 1));
    const d2 = dimension(V(R + 0.3, 0.02, F), V(R + 0.3, 0.02, B), "3000 mm", V(1, 0, 0));
    const d3 = dimension(V(R + 0.05, 0, B), V(R + 0.05, H, B), "2500 mm", V(1, 0, 0));
    root.add(d1.group, d2.group, d3.group);

    return (time) => {
      const tc = time % CYCLE;
      setOpacity(base, outCubic(seg(time, 0, 800)));
      const fadeOut = 1 - seg(tc, 10600, 700);

      const ks = seg(tc, 0, SWEEP);
      sweep.position.x = L + W * ks;
      setOpacity(sweep, Math.sin(Math.PI * ks));

      setOpacity(left, seg(tc, sweepAt(L), 500) * fadeOut);
      setOpacity(back, clamp01((sweep.position.x - L) / W + (ks >= 1 ? 1 : 0)) * fadeOut);

      for (const f of features) {
        const k = seg(tc, f.at, 450);
        setOpacity(f.obj, outCubic(k) * fadeOut);
        const pop = outCubic(seg(tc, f.at + 150, 400));
        f.tag.material.opacity = pop * fadeOut;
        f.tag.visible = pop * fadeOut > 0.01;
        f.tag.position.y = f.tagPos.y - 0.15 * (1 - pop);
      }
      const wt = outCubic(seg(tc, sweepAt(1.6), 400));
      wallTag.material.opacity = wt * fadeOut;
      wallTag.visible = wt * fadeOut > 0.01;

      d1.set(seg(tc, SWEEP + 300, 900), fadeOut);
      d2.set(seg(tc, SWEEP + 800, 900), fadeOut);
      d3.set(seg(tc, SWEEP + 1300, 900), fadeOut);
    };
  },
};

export const SCENES = { kitchen, catalog, scan };
export type SceneName = keyof typeof SCENES;
