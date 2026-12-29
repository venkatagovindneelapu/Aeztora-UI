"use client"

import * as React from "react"

/** Sets the size of the letters so the name is exactly as wide as the page, whatever font the site uses. */
export function FullWidthName({ children }: { children: string }) {
  const box = React.useRef<HTMLParagraphElement>(null)
  const word = React.useRef<HTMLSpanElement>(null)

  React.useLayoutEffect(() => {
    const outer = box.current
    const inner = word.current
    if (!outer || !inner) return
    let width = 0
    const fit = () => {
      width = outer.clientWidth
      const now = parseFloat(getComputedStyle(outer).fontSize)
      if (inner.offsetWidth > 0) outer.style.fontSize = `${((now * outer.clientWidth) / inner.offsetWidth) * 0.995}px`
    }
    fit()
    // Only a new width counts. The height changes because of this, and must not start it again.
    const sizes = new ResizeObserver(() => {
      if (outer.clientWidth !== width) requestAnimationFrame(fit)
    })
    sizes.observe(outer)
    // The title font can arrive after the page.
    document.fonts.ready.then(fit)
    return () => sizes.disconnect()
  }, [])

  return (
    <p ref={box} className="overflow-hidden pb-[0.14em] text-center font-heading text-[16cqw] leading-none font-normal tracking-tighter whitespace-nowrap">
      <span ref={word} className="inline-block">
        {children}
      </span>
    </p>
  )
}
