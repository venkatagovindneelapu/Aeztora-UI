/** Widths of the bars and the gaps between them, in turn. */
const code = "21131221311213221131121322113112213112231121312211321121312231121132"

export function LabelPiece() {
  const widths = [...code].map(Number)
  const total = widths.reduce((sum, width) => sum + width, 0)

  return (
    <>
      <div className="flex justify-between gap-4 p-4">
        <address className="leading-snug not-italic">
          <span className="font-medium">Halfsole Repairs</span>
          <br />
          Unit 4, Tanner&apos;s Yard
          <br />
          Northampton
        </address>
        <p className="grid size-16 shrink-0 place-content-center rounded-md border border-foreground/30 text-center text-xs leading-tight">
          <span className="text-sm font-semibold">Paid</span>
          to 5 kg
        </p>
      </div>
      <div className="border-t border-dashed px-4 pt-4 pb-3">
        <svg
          viewBox={`0 0 ${total} 10`}
          preserveAspectRatio="none"
          shapeRendering="crispEdges"
          role="img"
          aria-label="Barcode of the parcel"
          className="h-11 w-full fill-foreground"
        >
          {widths.map((width, i) =>
            i % 2 ? null : (
              <rect
                key={i}
                x={widths.slice(0, i).reduce((sum, item) => sum + item, 0)}
                width={width}
                height={10}
              />
            )
          )}
        </svg>
        <p className="mt-2 flex justify-between text-xs text-muted-foreground">
          <span className="font-mono">HS 4471 0926</span>
          Boots, size 43
        </p>
      </div>
    </>
  )
}
