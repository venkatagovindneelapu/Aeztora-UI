/** Small words inside a drawing. Whoever shows the drawing sets `--note`, so they read at any size. */
export const note =
  "fill-current stroke-none font-mono text-[length:var(--note)] opacity-70"

/** Joins points into a path. Rounded, so the server and the browser write the same text. */
export const line = (points: readonly (readonly [number, number])[]) =>
  points
    .map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join("")
