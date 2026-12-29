import { samplePhoto } from "@/lib/sample-photos"
import { cn } from "@/lib/utils"

export type Scene = "tower" | "storm" | "stairs" | "lens" | "house" | "harbour" | "ferry"

/** Sample photos. Put your own in their place. */
const photos: Record<Scene, string> = {
  tower: "lighthouse",
  storm: "storm",
  stairs: "spiral-stairs",
  lens: "lens",
  house: "cottage",
  harbour: "harbour",
  ferry: "ferry",
}

/** The archive is older than colour film, so every photo is shown in grey. */
export function Photo({ scene, className }: { scene: Scene; className?: string }) {
  return <img src={samplePhoto(photos[scene])} alt="" className={cn("block aspect-4/3 w-full bg-muted object-cover grayscale", className)} />
}

/** A strip of coast with depth lines. `shift` slides along it, so no two maps look the same. */
export function MapDrawing({ shift = 0, className }: { shift?: number; className?: string }) {
  const coast =
    "M-20 46C6 20 26 44 50 38S84 14 112 18s28 30 60 26 36-24 68-20 34 30 70 24 40-26 70-20"
  const soundings = [30, 74, 118, 152, 196, 238, 282, 330]
  return (
    <svg
      viewBox={`${shift} 0 240 96`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      fill="none"
      stroke="currentColor"
      className={cn("block w-full bg-card text-foreground", className)}
    >
      <path d={`${coast}V-10H-20Z`} fill="currentColor" stroke="none" opacity=".08" />
      <path
        d={`M-20 24h420M-20 48h420M-20 72h420${Array.from({ length: 10 }, (_, line) => `M${line * 40}-10v120`).join("")}`}
        strokeWidth=".4"
        opacity=".25"
      />
      <path d={coast} strokeWidth="1.100" />
      {[7, 15, 25, 37].map((depth, index) => (
        <path
          key={depth}
          d={coast}
          transform={`translate(0 ${depth})`}
          strokeWidth=".5"
          strokeDasharray={index > 1 ? "2 2" : undefined}
          opacity={0.65 - index * 0.12}
        />
      ))}
      <path d="M50 38 38-6M172 44 158-6M240 24 262-6M112 18 172 44M310 48 298-6" strokeWidth=".7" strokeDasharray="3 1.500" opacity=".6" />
      <g fill="currentColor" stroke="none" fontSize="5" opacity=".7" className="font-mono">
        {soundings.map((x, index) => (
          <text key={x} x={x} y={66 + ((index * 11) % 23)}>
            {3 + ((index * 7) % 12)}
          </text>
        ))}
      </g>
      {[50, 172, 310].map((x, index) => (
        <circle key={x} cx={x} cy={[38, 44, 48][index]} r="2" className="fill-card" />
      ))}
      <circle cx={shift > 60 ? 240 : 112} cy={shift > 60 ? 24 : 18} r="3" stroke="none" className="fill-brand" />
      <circle cx={shift > 60 ? 240 : 112} cy={shift > 60 ? 24 : 18} r="6.500" strokeWidth=".8" className="stroke-brand" />
      <g transform={`translate(${shift + 220} 76)`} strokeWidth=".6">
        <circle r="8" className="fill-card" />
        <path d="M0-12V12M-12 0H12" />
        <path d="M0-8 2.500 0 0 8-2.500 0Z" fill="currentColor" />
      </g>
    </svg>
  )
}
