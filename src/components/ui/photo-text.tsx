"use client"

import * as React from "react"
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

/**
 * Large letters with a photo inside. Pick a photo without very pale or very dark parts, so every letter
 * keeps its shape on a light and on a dark page. Until the photo is there, the letters show in the text colour.
 */
function PhotoText({
  src,
  drift = "scroll",
  zoom = 1,
  className,
  children,
  ...props
}: React.ComponentProps<"span"> & {
  /** Address of the photo. Change it and the new one fades in. */
  src: string
  /** What moves the photo inside the letters. */
  drift?: "scroll" | "pointer" | "none"
  /** Shows a smaller part of the photo, larger. 1 is as small as it goes. */
  zoom?: number
}) {
  const root = React.useRef<HTMLSpanElement>(null)
  const calm = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: root, offset: ["start end", "end start"] })
  const x = useMotionValue(50)
  const y = useMotionValue(50)
  const soft = { stiffness: 90, damping: 22 }
  const slowX = useSpring(x, soft)
  const slowY = useSpring(y, soft)
  const place = useTransform(() => {
    // All three are read every time, so each of them can move the photo.
    const [scrolled, left, top] = [scrollYProgress.get(), slowX.get(), slowY.get()]
    if (calm || drift === "none") return "50% 50%"
    return drift === "scroll" ? `50% ${Math.round(scrolled * 1000) / 10}%` : `${left}% ${top}%`
  })

  React.useEffect(() => {
    if (drift !== "pointer" || calm) return
    const move = (event: PointerEvent) => {
      const box = root.current?.getBoundingClientRect()
      if (!box?.width) return
      const share = (at: number, from: number, size: number) =>
        Math.min(100, Math.max(0, ((at - from) / size) * 60 + 20))
      x.set(share(event.clientX, box.left, box.width))
      y.set(share(event.clientY, box.top, box.height))
    }
    window.addEventListener("pointermove", move, { passive: true })
    return () => window.removeEventListener("pointermove", move)
  }, [drift, calm, x, y])

  return (
    <span
      ref={root}
      data-slot="photo-text"
      className={cn(
        "relative inline-block leading-none font-extrabold tracking-tighter text-transparent forced-colors:text-[CanvasText]",
        className
      )}
      {...props}
    >
      {children}
      <AnimatePresence initial={false}>
        <motion.span
          key={src}
          aria-hidden
          // Taller than the line, so the tails of letters are filled too.
          className="pointer-events-none absolute inset-x-0 -inset-y-[0.2em] bg-foreground bg-clip-text py-[0.2em] select-none forced-colors:hidden"
          style={{
            backgroundImage: `url("${src}")`,
            backgroundSize: zoom > 1 ? `${zoom * 100}% auto` : "cover",
            backgroundPosition: place,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: calm ? 0 : 0.5 }}
        >
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export { PhotoText }
