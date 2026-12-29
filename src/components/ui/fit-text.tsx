"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

/** The drawing is 1000 units wide and one capital high. */
const WIDTH = 1000
const HEIGHT = 100

/** Used until the font has been measured, and by the server. Most sans serif capitals are 0.7 em high. */
const GUESS = { size: HEIGHT / 0.7, x: 0, length: WIDTH }

/** Finds where the ink of the first letter starts and the last one ends, so both touch the edges of the box. */
function measure(node: SVGTextElement, text: string) {
  const context = document.createElement("canvas").getContext("2d")
  if (!context || !text) return GUESS
  const { fontFamily, fontWeight, fontStyle } = getComputedStyle(node)
  context.font = `${fontStyle} ${fontWeight} 200px ${fontFamily}`
  const line = context.measureText(text)
  const capital = context.measureText("H").actualBoundingBoxAscent
  const ink = line.actualBoundingBoxLeft + line.actualBoundingBoxRight
  if (!capital || !ink) return GUESS
  const stretch = WIDTH / ink
  return {
    size: (HEIGHT / capital) * 200,
    x: line.actualBoundingBoxLeft * stretch,
    length: line.width * stretch,
  }
}

/**
 * One line of type that fills its box from edge to edge. Give it a height, with a class or from its parent.
 * Made for capitals and digits: letters that go below the line stick out of the box.
 */
function FitText({
  children,
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  /** The words, as plain text. */
  children: string
}) {
  const textRef = React.useRef<SVGTextElement>(null)
  const [fit, setFit] = React.useState(GUESS)

  React.useEffect(() => {
    const update = () => {
      if (textRef.current) setFit(measure(textRef.current, children))
    }
    // Fonts often arrive after the first drawing.
    document.fonts.ready.then(update)
    document.fonts.addEventListener("loadingdone", update)
    return () => document.fonts.removeEventListener("loadingdone", update)
  }, [children])

  return (
    <span
      data-slot="fit-text"
      className={cn("relative block h-24 w-full font-heading font-semibold", className)}
      {...props}
    >
      <span className="sr-only">{children}</span>
      <svg
        aria-hidden
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        className="absolute inset-0 size-full overflow-visible fill-current select-none"
      >
        <text
          ref={textRef}
          x={fit.x}
          y={HEIGHT}
          textLength={fit.length}
          lengthAdjust="spacingAndGlyphs"
          fontSize={fit.size}
        >
          {children}
        </text>
      </svg>
    </span>
  )
}

export { FitText }
