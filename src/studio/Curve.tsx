import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Orbit, Grid3X3 } from "lucide-react";

const tau = Math.PI * 2;
const { cos, sin } = Math;
const curves = [
  {
    name: "Trefoil",
    radius: 0.52,
    point: (t: number) => [
      sin(t) + 2 * sin(2 * t),
      cos(t) - 2 * cos(2 * t),
      -sin(3 * t),
    ],
  },
  {
    name: "Wave",
    radius: 0.58,
    point: (t: number) => [2.32 * cos(t), 2.32 * sin(t), 1.24 * sin(4 * t)],
  },
  {
    name: "Infinity",
    radius: 0.6,
    point: (t: number) => [2.65 * cos(t), 1.54 * sin(2 * t), 1.02 * sin(t)],
  },
];

function setup(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d")!;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let rx = 0,
    ry = 0,
    spin = 0,
    phase = 0,
    last = 0,
    frame = 0,
    visible = true;
  let pointer: PointerEvent | null = null;
  let selected = 0,
    wire = false,
    playing = !motion.matches;
  const count = 336;
  const samples = curves.map((c) =>
    Array.from({ length: count }, (_, i) => c.point((i * tau) / count)),
  );
  const points = Array.from({ length: count }, (_, i) => ({
    x: 0,
    y: 0,
    z: 0,
    i,
  }));
  const ordered = [...points];
  function draw() {
    const ctx = context;
    const scale = canvas.height / 7.55;
    ctx.setTransform(scale, 0, 0, scale, canvas.width / 2, canvas.height / 2);
    ctx.clearRect(-6, -5, 12, 10);
    const a = ry + 0.37 * sin(spin),
      b = rx + (selected === 1 ? 0.85 : 0.22) + 0.25 * sin(spin * 1.7);
    const roll = spin * 0.32 + (selected === 0 ? 0.08 : -0.22);
    const c = cos(a),
      s = sin(a),
      u = cos(b),
      v = sin(b),
      w = cos(roll),
      h = sin(roll);
    for (const p of points) {
      const [x, y, z] = samples[selected][p.i];
      const X = x * c + z * s,
        Z = z * c - x * s,
        Y = y * u - Z * v;
      p.x = X * w - Y * h;
      p.y = Y * w + X * h;
      p.z = y * v + Z * u;
    }
    // Project the circular cross sections perpendicular to the curve tangent.
    ordered.sort((p, q) => p.z - q.z);
    const radius = curves[selected].radius;
    ctx.lineWidth = 0.014;
    for (const p of ordered) {
      if (wire && p.i % 3) continue;
      const prev = points[(p.i + count - 1) % count],
        next = points[(p.i + 1) % count];
      const dx = next.x - prev.x,
        dy = next.y - prev.y,
        dz = next.z - prev.z;
      const angle = Math.atan2(dy, dx) + Math.PI / 2;
      const ratio = Math.abs(dz) / Math.hypot(dx, dy, dz);
      const glint = Math.pow(
        (1 + cos(((p.i * tau) / count) * 2 - phase)) / 2,
        18,
      );
      const light = Math.max(0, Math.min(1, 0.56 + p.z * 0.17 - p.y * 0.055));
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, radius, radius * ratio + 0.045, angle, 0, tau);
      if (!wire) {
        const g = ctx.createLinearGradient(
          p.x - radius * 0.68,
          p.y - radius * 0.68,
          p.x + radius * 0.68,
          p.y + radius * 0.68,
        );
        g.addColorStop(0, "#b2edff");
        g.addColorStop(0.18, "#6291ff");
        g.addColorStop(0.46, "#204bff");
        g.addColorStop(0.83, "#0716a6");
        g.addColorStop(1, "#386eff");
        ctx.fillStyle = g;
        ctx.fill();
        ctx.fillStyle = "rgba(2,12,105," + 0.55 * (1 - light) + ")";
        ctx.fill();
      }
      ctx.strokeStyle = wire
        ? "rgba(56,103,255," + (0.32 + 0.6 * light) + ")"
        : "rgba(210,243,255," + (0.12 + light * 0.29 + glint * 0.48) + ")";
      ctx.stroke();
    }
  }
  function tick(time: number) {
    frame = 0;
    if (!visible || !playing || pointer) return;
    const dt = Math.min((time - last) / 1000, 0.05);
    if (dt >= 0.03) {
      spin += dt * 0.55;
      phase += dt * 1.9;
      last = time;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function schedule() {
    cancelAnimationFrame(frame);
    if (visible && playing && !pointer) frame = requestAnimationFrame(tick);
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  });
  observer.observe(canvas);
  const resize = new ResizeObserver(() => {
    const density = Math.min(2, devicePixelRatio);
    canvas.width = Math.round(canvas.clientWidth * density);
    canvas.height = Math.round(canvas.clientHeight * density);
    draw();
  });
  resize.observe(canvas);
  canvas.onpointerdown = (e) => {
    pointer = e;
    canvas.setPointerCapture(e.pointerId);
    schedule();
  };
  canvas.onpointermove = (e) => {
    if (pointer?.pointerId !== e.pointerId) return;
    ry += (e.clientX - pointer.clientX) * 0.012;
    rx -= (e.clientY - pointer.clientY) * 0.012;
    pointer = e;
    draw();
  };
  canvas.onlostpointercapture = () => {
    pointer = null;
    schedule();
  };
  canvas.onkeydown = (e) => {
    if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key))
      return;
    e.preventDefault();
    rx += e.key === "ArrowUp" ? 0.2 : e.key === "ArrowDown" ? -0.2 : 0;
    ry += e.key === "ArrowLeft" ? -0.2 : e.key === "ArrowRight" ? 0.2 : 0;
    draw();
  };
  function reset() {
    rx = ry = spin = phase = 0;
    draw();
  }
  return {
    reset,
    update(index: number, lines: boolean, run: boolean) {
      if (selected !== index) {
        selected = index;
        reset();
      }
      wire = lines;
      playing = run;
      draw();
      schedule();
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      canvas.onpointerdown =
        canvas.onpointermove =
        canvas.onlostpointercapture =
        canvas.onkeydown =
          null;
    },
  };
}
export default function Curve() {
  const ref = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof setup>>();
  const [shape, select] = useState(0);
  const [lines, mesh] = useState(false);
  const [run, play] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => play(!motion.matches);
    motion.addEventListener("change", change);
    scene.current = setup(ref.current!);
    return () => {
      motion.removeEventListener("change", change);
      scene.current?.dispose();
    };
  }, []);
  useEffect(
    () => scene.current?.update(shape, lines, run),
    [shape, lines, run],
  );
  return (
    <figure className="sculpture" aria-label="Interactive 3D curves">
      <div className="field">
        <small>
          <Orbit size={15} /> Drag to rotate
        </small>
        <canvas
          ref={ref}
          tabIndex={0}
          aria-label={
            curves[shape].name + " curve. Drag or use arrow keys to rotate."
          }
        />
      </div>
      <figcaption>
        <div className="shapes">
          {curves.map(({ name }, i) => (
            <button
              key={name}
              aria-pressed={shape === i}
              onClick={() => select(i)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="tools3d">
          <button
            aria-label="Wireframe"
            title="Wireframe"
            aria-pressed={lines}
            onClick={() => mesh(!lines)}
          >
            <Grid3X3 />
          </button>
          <button
            aria-label={run ? "Pause animation" : "Play animation"}
            title={run ? "Pause" : "Play"}
            onClick={() => play(!run)}
          >
            {run ? <Pause /> : <Play />}
          </button>
          <button
            aria-label="Reset rotation"
            title="Reset rotation"
            onClick={() => scene.current?.reset()}
          >
            <RotateCcw />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
