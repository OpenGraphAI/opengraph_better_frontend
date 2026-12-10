// The hero's particle globe: land drawn as dots on a slowly turning sphere,
// with a few accent "memory" points linked by arcs. Plain 2D canvas with a
// hand-rolled projection, so the home page does not load a 3D library for it.

import { LAND_BITS, LAND_COLUMNS, LAND_ROWS } from "./land.js";

const SPHERE_SAMPLES = 15000;
const TILT = (20 * Math.PI) / 180; // leans the north, where most land is, toward the viewer
const SPIN_PER_MS = (2 * Math.PI) / 90000; // one turn every 90 seconds
const START_LONGITUDE = 20; // opens on Europe and Africa
const OCEAN_EVERY = 4; // keep one sea sample in four, as a faint grid that rounds out the sphere
const DRAG_SPIN_PER_PX = 0.006;
const ALPHA_STEPS = 6;
const MAX_DPR = 2;
const ARC_STEPS = 48;
const PULSE_MS = 3600;

// [longitude, latitude] of the accent points, and which pairs an arc joins.
const NODES = [[-122, 37], [-74, 41], [-46, -23], [0, 51], [31, 30], [77, 28], [139, 36], [151, -34]];
const ARCS = [[0, 1], [1, 3], [3, 5], [5, 6], [1, 2], [3, 4], [6, 7]];

const cssColor = (name, fallback) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

function toVector(lon, lat) {
  const phi = (lat * Math.PI) / 180;
  const theta = (lon * Math.PI) / 180;
  return [Math.cos(phi) * Math.sin(theta), Math.sin(phi), Math.cos(phi) * Math.cos(theta)];
}

function landMask() {
  const bytes = Uint8Array.from(atob(LAND_BITS), (char) => char.charCodeAt(0));
  return (lon, lat) => {
    const column = Math.min(LAND_COLUMNS - 1, Math.floor(((lon + 180) / 360) * LAND_COLUMNS));
    const row = Math.min(LAND_ROWS - 1, Math.floor(((90 - lat) / 180) * LAND_ROWS));
    const cell = row * LAND_COLUMNS + column;
    return (bytes[cell >> 3] & (0x80 >> (cell & 7))) !== 0;
  };
}

/** Evenly spread points over the sphere (Fibonacci lattice), split into land and a thinned-out sea. */
function spherePoints() {
  const isLand = landMask();
  const golden = Math.PI * (3 - Math.sqrt(5));
  const land = [];
  const ocean = [];
  for (let i = 0; i < SPHERE_SAMPLES; i += 1) {
    const y = 1 - ((i + 0.5) / SPHERE_SAMPLES) * 2;
    const lat = (Math.asin(y) * 180) / Math.PI;
    const lon = ((((i * golden * 180) / Math.PI) % 360) + 360) % 360 - 180;
    if (isLand(lon, lat)) land.push(...toVector(lon, lat));
    else if (i % OCEAN_EVERY === 0) ocean.push(...toVector(lon, lat));
  }
  return { land: Float32Array.from(land), ocean: Float32Array.from(ocean) };
}

/** Points along the great circle between two unit vectors, lifted off the surface mid-way. */
function arcPoints(from, to) {
  const angle = Math.acos(Math.min(1, from[0] * to[0] + from[1] * to[1] + from[2] * to[2]));
  const points = [];
  for (let step = 0; step <= ARC_STEPS; step += 1) {
    const t = step / ARC_STEPS;
    const a = Math.sin((1 - t) * angle) / Math.sin(angle);
    const b = Math.sin(t * angle) / Math.sin(angle);
    const lift = 1 + Math.sin(t * Math.PI) * angle * 0.14;
    points.push([(a * from[0] + b * to[0]) * lift, (a * from[1] + b * to[1]) * lift, (a * from[2] + b * to[2]) * lift]);
  }
  return points;
}

export function initialiseHeroEarth() {
  const canvas = document.querySelector("[data-hero-earth]");
  const context = canvas?.getContext("2d");
  if (!canvas || !context) return;

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const ink = cssColor("--ink-strong", "#111111");
  const accent = cssColor("--accent", "#ffc700");
  const { land, ocean } = spherePoints();
  const nodes = NODES.map(([lon, lat]) => toVector(lon, lat));
  const arcs = ARCS.map(([from, to]) => arcPoints(nodes[from], nodes[to]));
  const cosTilt = Math.cos(TILT);
  const sinTilt = Math.sin(TILT);

  let size = 0;
  let dpr = 1;
  let frame = 0;
  let visible = true;
  let lastTime = 0;
  let rotation = (-START_LONGITUDE * Math.PI) / 180;
  let dragVelocity = 0;
  let dragX = null;
  let cosSpin = 1;
  let sinSpin = 0;

  // Spin about the vertical axis, then lean the axis toward the viewer.
  // Returns screen x, screen y and depth (positive = facing the viewer).
  const project = (x, y, z, out) => {
    const spunX = x * cosSpin + z * sinSpin;
    const spunZ = z * cosSpin - x * sinSpin;
    out[0] = spunX;
    out[1] = y * cosTilt - spunZ * sinTilt;
    out[2] = y * sinTilt + spunZ * cosTilt;
    return out;
  };

  function draw(time) {
    const elapsed = lastTime ? Math.min(time - lastTime, 64) : 0;
    lastTime = time;
    if (dragX === null) {
      rotation += (SPIN_PER_MS * elapsed) + dragVelocity;
      dragVelocity *= 0.94;
    }
    cosSpin = Math.cos(rotation);
    sinSpin = Math.sin(rotation);

    const radius = size * 0.44;
    const centre = size / 2;
    const dot = Math.max(1.1, size / 420);
    const point = [0, 0, 0];

    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.clearRect(0, 0, size, size);

    context.fillStyle = ink;
    context.globalAlpha = 0.16;
    for (let i = 0; i < ocean.length; i += 3) {
      project(ocean[i], ocean[i + 1], ocean[i + 2], point);
      if (point[2] <= 0) continue;
      context.fillRect(centre + point[0] * radius - dot * 0.4, centre - point[1] * radius - dot * 0.4, dot * 0.8, dot * 0.8);
    }

    // The far side shows through faintly, so the globe reads as a volume.
    for (let step = 0; step <= ALPHA_STEPS; step += 1) {
      const far = step === 0;
      context.globalAlpha = far ? 0.1 : 0.22 + (step / ALPHA_STEPS) * 0.68;
      const side = far ? dot * 0.8 : dot * (0.8 + (step / ALPHA_STEPS) * 0.5);
      for (let i = 0; i < land.length; i += 3) {
        project(land[i], land[i + 1], land[i + 2], point);
        const bucket = point[2] <= 0 ? 0 : 1 + Math.min(ALPHA_STEPS - 1, Math.floor(point[2] * ALPHA_STEPS));
        if (bucket !== step) continue;
        context.fillRect(centre + point[0] * radius - side / 2, centre - point[1] * radius - side / 2, side, side);
      }
    }

    context.lineWidth = Math.max(1, dot * 0.7);
    context.strokeStyle = ink;
    arcs.forEach((arc, index) => {
      // Arcs behind the globe are hidden rather than drawn through it.
      context.globalAlpha = 0.34;
      context.beginPath();
      let drawing = false;
      arc.forEach(([x, y, z]) => {
        project(x, y, z, point);
        if (point[2] <= 0.05) {
          drawing = false;
          return;
        }
        const px = centre + point[0] * radius;
        const py = centre - point[1] * radius;
        if (drawing) context.lineTo(px, py);
        else context.moveTo(px, py);
        drawing = true;
      });
      context.stroke();

      if (motion.matches) return;
      const progress = ((time / PULSE_MS) + index * 0.37) % 1;
      const [x, y, z] = arc[Math.round(progress * ARC_STEPS)];
      project(x, y, z, point);
      if (point[2] <= 0.05) return;
      context.globalAlpha = 1;
      context.fillStyle = accent;
      context.beginPath();
      context.arc(centre + point[0] * radius, centre - point[1] * radius, dot * 1.7, 0, Math.PI * 2);
      context.fill();
    });

    nodes.forEach(([x, y, z], index) => {
      project(x, y, z, point);
      if (point[2] <= 0.05) return;
      const px = centre + point[0] * radius;
      const py = centre - point[1] * radius;
      const pulse = motion.matches ? 0.5 : ((time / PULSE_MS) + index * 0.21) % 1;
      context.globalAlpha = (1 - pulse) * 0.55 * point[2];
      context.strokeStyle = accent;
      context.lineWidth = Math.max(1, dot);
      context.beginPath();
      context.arc(px, py, dot * (3 + pulse * 7), 0, Math.PI * 2);
      context.stroke();
      context.globalAlpha = 1;
      context.fillStyle = ink;
      context.beginPath();
      context.arc(px, py, dot * 3.1, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = accent;
      context.beginPath();
      context.arc(px, py, dot * 2.2, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = ink;
    });
    context.globalAlpha = 1;

    if (!motion.matches && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }

  const sync = () => {
    cancelAnimationFrame(frame);
    lastTime = 0;
    if (!size || !visible || document.hidden) return;
    if (motion.matches) draw(0);
    else frame = requestAnimationFrame(draw);
  };

  const resize = () => {
    const next = Math.round(canvas.clientWidth);
    if (!next || next === size) return;
    size = next;
    dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    sync();
  };

  // Drag sideways to spin. Vertical touch movement still scrolls the page
  // (touch-action: pan-y on the canvas).
  canvas.addEventListener("pointerdown", (event) => {
    if (motion.matches) return;
    dragX = event.clientX;
    dragVelocity = 0;
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener("pointermove", (event) => {
    if (dragX === null) return;
    dragVelocity = (event.clientX - dragX) * DRAG_SPIN_PER_PX;
    rotation += dragVelocity;
    dragX = event.clientX;
  });
  const endDrag = () => { dragX = null; };
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }, { threshold: 0.01 }).observe(canvas);
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", sync);
  new ResizeObserver(resize).observe(canvas);
  resize();
}
