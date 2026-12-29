"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

type ThemeName = "light" | "dark"

const glide =
  "transition-[transform,translate,rotate,scale,opacity] duration-500 ease-[cubic-bezier(0.34,1.2,0.64,1)] motion-reduce:transition-none"

/** The sun: a disc with rays. For the moon the rays pull in, the disc grows and a second disc covers part of it. */
function SunMoon({ dark, className }: { dark: boolean; className?: string }) {
  const mask = React.useId()
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={cn("overflow-visible", glide, dark ? "-rotate-30" : "rotate-0", className)}
    >
      <mask id={mask}>
        <rect width="24" height="24" fill="white" />
        <circle
          cx="12"
          cy="12"
          r="7"
          fill="black"
          className={glide}
          style={{ transform: dark ? "translate(5px, -3.5px)" : "translate(17px, -12px)" }}
        />
      </mask>
      <circle
        cx="12"
        cy="12"
        r="9"
        fill="currentColor"
        mask={`url(#${mask})`}
        className={cn("origin-center", glide)}
        style={{ transform: `scale(${dark ? 1 : 0.5})` }}
      />
      <g
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className={cn("origin-center", glide, dark ? "scale-50 rotate-45 opacity-0" : "scale-100 rotate-0 opacity-100")}
      >
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <path key={angle} d="M12 1.5v2" transform={`rotate(${angle} 12 12)`} />
        ))}
      </g>
    </svg>
  )
}

/** Light or dark. It only tells you what was chosen: put the class on the page yourself, or hand it to your theme library. */
function ThemeSwitch({
  value,
  defaultValue = "light",
  onValueChange,
  look = "button",
  size = "default",
  className,
  onClick,
  "aria-label": label = "Dark theme",
  ...props
}: Omit<React.ComponentProps<"button">, "value" | "defaultValue"> & {
  /** The theme, when you keep it yourself. */
  value?: ThemeName
  defaultValue?: ThemeName
  /** Called with the new theme and the middle of the switch on the screen, so a page can wipe open from there. */
  onValueChange?: (value: ThemeName, from: { x: number; y: number }) => void
  /** `button` is a square with the icon. `track` is a wide switch whose knob is the sun. */
  look?: "button" | "track"
  size?: "sm" | "default" | "lg"
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const theme = value ?? inner
  const dark = theme === "dark"

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label={label}
      data-slot="theme-switch"
      data-theme-name={theme}
      onClick={(event) => {
        onClick?.(event)
        if (event.defaultPrevented) return
        const box = event.currentTarget.getBoundingClientRect()
        const next = dark ? "light" : "dark"
        setInner(next)
        onValueChange?.(next, { x: box.left + box.width / 2, y: box.top + box.height / 2 })
      }}
      className={cn(
        "relative inline-flex shrink-0 cursor-default items-center outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
        look === "button" &&
          "justify-center rounded-lg border border-input bg-background text-foreground shadow-control transition-colors hover:bg-muted dark:bg-input/30 dark:hover:bg-input/50",
        look === "button" && { sm: "size-7 [&>svg]:size-4", default: "size-8 [&>svg]:size-4.5", lg: "size-11 [&>svg]:size-6" }[size],
        look === "track" &&
          "w-[calc(var(--knob)*2+0.5rem)] rounded-full border border-foreground/10 bg-muted p-[3px] transition-colors duration-500 motion-reduce:transition-none data-[theme-name=dark]:bg-[color-mix(in_oklab,var(--brand)_28%,var(--card))]",
        look === "track" && { sm: "[--knob:--spacing(5)]", default: "[--knob:--spacing(6.5)]", lg: "[--knob:--spacing(9)]" }[size],
        className
      )}
      {...props}
    >
      {look === "button" ? (
        <SunMoon dark={dark} />
      ) : (
        <>
          <Sky dark={dark} />
          <span
            className={cn(
              "relative flex size-(--knob) items-center justify-center rounded-full bg-background text-foreground shadow-raised ring-1 ring-foreground/10",
              glide,
              dark ? "translate-x-[calc(var(--knob)+0.5rem-8px)]" : "translate-x-0 text-warning"
            )}
          >
            <SunMoon dark={dark} className="size-[62%]" />
          </span>
        </>
      )}
    </button>
  )
}

/** Three small stars that come out on the left once the knob has left that side. */
function Sky({ dark }: { dark: boolean }) {
  const stars = [
    { x: 22, y: 30, size: 3 },
    { x: 34, y: 62, size: 2 },
    { x: 14, y: 66, size: 2 },
  ]
  return (
    <span aria-hidden className="absolute inset-0">
      {stars.map((star, index) => (
        <span
          key={star.x}
          className={cn("absolute rotate-45 bg-foreground", glide, dark ? "scale-100 opacity-100" : "scale-0 opacity-0")}
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            transitionDelay: dark ? `${120 + index * 70}ms` : "0ms",
          }}
        />
      ))}
    </span>
  )
}

export { ThemeSwitch, type ThemeName }
