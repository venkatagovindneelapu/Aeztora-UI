/**
 * A strip of film with the keeper circled in grease pencil and one frame crossed out.
 * Line work only, in the ink of whatever it sits on.
 */
const FRAME = { width: 68, height: 52, top: 28, step: 77, left: 8 }

/** What each frame holds, drawn as one stroke: a horizon, a figure, a hill, a window. */
const subjects = [
  "M10 35h48",
  "M34 11v28M23 39h22",
  "M10 40l16-16 13 10 19-20",
  "M15 13h38v26H15z",
]

const holes = Array.from({ length: 16 }, (_, index) => 11 + index * 19.6)

export function SheetDrawing({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 320 116"
      fill="none"
      stroke="currentColor"
      className={className}
    >
      <rect x="0.5" y="6.5" width="319" height="103" rx="3" opacity="0.3" />
      {holes.map((x) => (
        <g key={x} opacity="0.3">
          <rect x={x} y="13.5" width="9" height="6" rx="1" />
          <rect x={x} y="96.5" width="9" height="6" rx="1" />
        </g>
      ))}
      {subjects.map((subject, index) => {
        const x = FRAME.left + index * FRAME.step + 0.5
        return (
          <g key={subject} transform={`translate(${x} ${FRAME.top + 0.5})`}>
            <rect width={FRAME.width} height={FRAME.height} rx="1.5" opacity="0.45" />
            <path d={subject} opacity="0.35" />
            <text
              x="0"
              y="61"
              stroke="none"
              fill="currentColor"
              opacity="0.6"
              fontSize="6"
              letterSpacing="0.6"
              className="font-mono"
            >
              {index + 21}A
            </text>
          </g>
        )
      })}
      {/* The keeper, and one that did not make it. */}
      <g stroke="var(--brand)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M196 20c30-3 50 12 49 34-1 22-24 36-52 35-26-1-44-16-43-36 1-18 17-30 41-33 10-1 17 0 23 3" />
      </g>
      <path d="M247 36l52 36M299 36l-52 36" opacity="0.5" strokeLinecap="round" />
    </svg>
  )
}
