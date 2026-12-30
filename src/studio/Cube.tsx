import { useEffect, useRef } from "react";
import { Rotate3D } from "lucide-react";

type Point = [number, number, number];
const axis = [-1, 0, 1];
const blocks = axis.flatMap((x) =>
  axis.flatMap((y) => axis.map((z) => [x, y, z] as Point)),
);
const palettes = [
  ["#96bcff", "#436dff", "#264fff", "#1036e8", "#1335c4", "#06168e"],
  ["#f8fcff", "#c6d6ff", "#d8e6ff", "#9dbaff", "#adc6ff", "#7794e8"],
  ["#607eff", "#244dff", "#2043dc", "#0919a4", "#0c219d", "#030956"],
];

// Orthographic projection. Draw complete blocks from back to front.
function render(canvas: HTMLCanvasElement, angle: number, pitch: number) {
  const ctx = canvas.getContext("2d")!;
  const unit = canvas.width / 500;
  ctx.setTransform(unit, 0, 0, unit, canvas.width / 2, canvas.height / 2);
  ctx.clearRect(-250, -250, 500, 500);
  const c = Math.cos(angle),
    s = Math.sin(angle),
    u = Math.sin(pitch),
    v = Math.cos(pitch);
  const project = ([x, y, z]: Point) => [
    x * c - z * s,
    (x * s + z * c) * u - y * v,
    (x * s + z * c) * v + y * u,
  ];
  const sorted = blocks
    .map((b) => ({ b, depth: project(b)[2] }))
    .sort((a, b) => a.depth - b.depth);
  for (const {
    b: [x, y, z],
  } of sorted) {
    const loose = x === 1 && y === 1 && z === -1;
    const center = [
      x * 84 + (loose ? 22 : 0),
      y * 84 + (loose ? 22 : 0),
      z * 84 - (loose ? 22 : 0),
    ];
    const colors =
      palettes[
        loose ||
        (x === -1 && y === 0 && z === 1) ||
        (x === 1 && y === -1 && z === 0)
          ? 1
          : (x + y + z) % 3 === 0
            ? 2
            : 0
      ];
    function face(normal: number, sign: number, tone: number) {
      const points = [
        [1, 1],
        [-1, 1],
        [-1, -1],
        [1, -1],
      ].map(([a, b]) => {
        const p = [...center] as Point;
        p[normal] += sign * 39;
        p[(normal + 1) % 3] += a * 39;
        p[(normal + 2) % 3] += b * 39;
        return project(p);
      });
      const ys = points.map((p) => p[1]);
      const fill = ctx.createLinearGradient(
        0,
        Math.min(...ys),
        0,
        Math.max(...ys),
      );
      fill.addColorStop(0, colors[tone]);
      fill.addColorStop(1, colors[tone + 1]);
      ctx.beginPath();
      points.forEach(([a, b]) => ctx.lineTo(a, b));
      ctx.closePath();
      ctx.lineJoin = "round";
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = fill;
      ctx.stroke();
      ctx.lineWidth = 1.1;
      ctx.strokeStyle = "#ffffff61";
      ctx.stroke();
    }
    face(1, 1, 0);
    face(0, Math.sign(s), s * c > 0 ? 4 : 2);
    face(2, Math.sign(c), s * c > 0 ? 2 : 4);
  }
}

export default function Cube() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const turn = useRef(() => {});
  useEffect(() => {
    const el = canvas.current!;
    let angle = 0.69,
      target = angle,
      startX = 0,
      startY = 0,
      pitch = 0.52,
      frame = 0,
      drag: PointerEvent | null = null;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    function draw() {
      cancelAnimationFrame(frame);
      angle += (target - angle) * (reduced.matches ? 1 : 0.13);
      render(el, angle, pitch);
      if (Math.abs(angle - target) > 0.001) frame = requestAnimationFrame(draw);
    }
    turn.current = () => {
      target += Math.PI / 2;
      draw();
    };
    el.onpointerdown = (e) => {
      startX = e.clientX;
      startY = e.clientY;
      drag = e;
      el.setPointerCapture(e.pointerId);
    };
    el.onpointermove = (e) => {
      if (!drag || drag.pointerId !== e.pointerId) return;
      target += (e.clientX - drag.clientX) * 0.012;
      pitch = Math.max(
        0.23,
        Math.min(0.83, pitch + (e.clientY - drag.clientY) * 0.006),
      );
      drag = e;
      draw();
    };
    el.onpointerup = (e) => {
      if (Math.hypot(startX - e.clientX, startY - e.clientY) < 5)
        turn.current();
    };
    el.onlostpointercapture = () => {
      drag = null;
    };
    draw();
    return () => {
      cancelAnimationFrame(frame);
      el.onpointerup =
        el.onpointerdown =
        el.onpointermove =
        el.onlostpointercapture =
          null;
    };
  }, []);
  return (
    <figure className="model">
      <canvas
        width="1250"
        height="1250"
        ref={canvas}
        aria-label="A draggable cube of cobalt and frosted blocks"
      />
      <button onClick={() => turn.current()}>
        <Rotate3D size={17} /> Drag or click to rotate
      </button>
    </figure>
  );
}
