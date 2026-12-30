// Hand-authored fictional examples. Both axes use a 0–100 scale.
export const samples = [
  [8, 12, 0],
  [12, 33, 0],
  [29, 14, 0],
  [18, 49, 0],
  [39, 26, 0],
  [20, 68, 1],
  [44, 48, 1],
  [54, 33, 1],
  [71, 26, 1],
  [55, 62, 1],
  [36, 82, 1],
  [65, 84, 2],
  [82, 54, 2],
  [94, 76, 2],
  [86, 92, 2],
  [73, 70, 2],
];
export function classify(x: number, y: number) {
  const nearest = samples
    .map(([a, b, label], id) => ({
      id,
      label,
      distance: Math.hypot(a - x, b - y),
    }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 3);
  const labels = nearest.map((n) => n.label);
  const winner = labels[1] === labels[2] ? labels[1] : labels[0];
  return { nearest, winner };
}
