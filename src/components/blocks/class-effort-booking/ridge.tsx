/** The whole hour is 13 points wide, so a short class is also a short mountain. */
const POINTS = 12
const W = 600
const H = 100

/** The effort of a class as a mountain ridge, minute by minute. */
export function Ridge({ effort, on }: { effort: number[]; on: boolean }) {
  const x = (i: number) => (i / POINTS) * W
  const y = (value: number) => H - 3 - value * 9
  const all = [0, ...effort, 0]
  const line = all.reduce((path, value, i) => {
    if (i === 0) return `M0 ${y(value)}`
    const mid = (x(i - 1) + x(i)) / 2
    return `${path}C${mid} ${y(all[i - 1])} ${mid} ${y(value)} ${x(i)} ${y(value)}`
  }, "")
  const end = x(all.length - 1)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden className="absolute inset-x-0 bottom-0 h-full w-full">
      <path d={`${line}V${H}H0Z`} className={`transition-[fill] duration-300 ${on ? "fill-brand/30" : "fill-foreground/9"}`} />
      <path d={line} fill="none" vectorEffect="non-scaling-stroke" strokeWidth="1.750" className={`transition-[stroke] duration-300 ${on ? "stroke-brand" : "stroke-foreground/50"}`} />
      <path d={`M${end} ${H}V${H - 10}`} vectorEffect="non-scaling-stroke" className="stroke-foreground/50" />
    </svg>
  )
}
