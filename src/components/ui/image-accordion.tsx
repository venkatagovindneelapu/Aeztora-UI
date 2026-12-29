"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

const AccordionContext = React.createContext<{
  id: string
  value: string
  trigger: "hover" | "press"
  choose: (value: string) => void
} | null>(null)
const SpotContext = React.createContext({ index: 0, active: 0 })

/**
 * Tall photo cards of which one is wide. Every panel always has its full width and slides under the next one,
 * so opening only moves things and never squeezes a picture. Narrow boxes stack the panels instead.
 */
function ImageAccordion({
  value: valueProp,
  defaultValue,
  onValueChange,
  trigger = "hover",
  strip = 60,
  className,
  style,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "defaultValue"> & {
  /** The open panel. Use with `onValueChange`. */
  value?: string
  /** The panel that is open at the start. The first one when left out. */
  defaultValue?: string
  /** Called when another panel opens. */
  onValueChange?: (value: string) => void
  /** Open when the pointer is on a panel, or only when it is pressed. Focus and touch always work. */
  trigger?: "hover" | "press"
  /** How much of a closed panel stays in view, in pixels. */
  strip?: number
}) {
  const id = React.useId()
  const panels = React.Children.toArray(children) as React.ReactElement<{ value: string }>[]
  const [inner, setInner] = React.useState(defaultValue ?? panels[0]?.props.value ?? "")
  const value = valueProp ?? inner
  const active = Math.max(0, panels.findIndex((panel) => panel.props.value === value))

  return (
    <AccordionContext.Provider
      value={{
        id,
        value,
        trigger,
        choose: (next) => {
          if (next === value) return
          setInner(next)
          onValueChange?.(next)
        },
      }}
    >
      <div data-slot="image-accordion" className={cn("@container w-full text-sm", className)} {...props}>
        <div
          className="relative isolate h-[calc(var(--open)+(var(--n)-1)*var(--strip))] overflow-hidden rounded-xl bg-muted ring-1 ring-foreground/10 [--open:15rem] @lg:h-96"
          style={{ "--n": panels.length, "--strip": `${strip}px`, ...style } as React.CSSProperties}
        >
          {panels.map((panel, index) => (
            <SpotContext.Provider key={panel.key} value={{ index, active }}>
              {panel}
            </SpotContext.Provider>
          ))}
        </div>
      </div>
    </AccordionContext.Provider>
  )
}

const slide = "transition-transform duration-500 ease-[cubic-bezier(0.3,0.9,0.3,1)] motion-reduce:transition-none"

/** One photo with its name. The children show when it is open and may hold links and buttons. */
function ImageAccordionItem({
  value,
  title,
  image,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  /** Unique name of the panel. */
  value: string
  /** The name on the panel. */
  title: string
  /** The picture. Any element that fills its box. */
  image: React.ReactNode
}) {
  const accordion = React.useContext(AccordionContext)
  const { index, active } = React.useContext(SpotContext)
  if (!accordion) throw new Error("ImageAccordionItem must be used within <ImageAccordion />")
  const open = accordion.value === value
  const content = `${accordion.id}-${value}`

  return (
    <div
      data-slot="image-accordion-item"
      data-open={open ? "" : undefined}
      onPointerEnter={(event) => {
        if (accordion.trigger === "hover" && event.pointerType === "mouse") accordion.choose(value)
      }}
      className={cn(
        "group/panel absolute inset-x-0 top-0 h-(--open) translate-y-(--shift) overflow-hidden border-t border-background @lg:inset-x-auto @lg:left-0 @lg:h-full @lg:w-[calc(100%-(var(--n)-1)*var(--strip))] @lg:translate-x-(--shift) @lg:translate-y-0 @lg:border-t-0 @lg:border-l",
        slide,
        className
      )}
      style={
        {
          zIndex: index,
          // 100% is the length of an open panel, because every panel has that length.
          "--shift": index > active ? `calc(${index - 1} * var(--strip) + 100%)` : `calc(${index} * var(--strip))`,
        } as React.CSSProperties
      }
      {...props}
    >
      <div
        className={cn(
          "absolute inset-0 *:[img,video]:size-full *:[img,video]:object-cover",
          slide,
          // A closed panel shows the middle of its picture, not the left edge.
          !open && "-translate-y-[calc(50%-var(--strip)/2)] @lg:-translate-x-[calc(50%-var(--strip)/2)] @lg:translate-y-0"
        )}
      >
        {image}
      </div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={content}
        aria-label={title}
        onClick={() => accordion.choose(value)}
        onFocus={(event) => event.currentTarget.matches(":focus-visible") && accordion.choose(value)}
        className="absolute inset-0 cursor-pointer outline-none focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-inset"
      />
      <span
        aria-hidden
        className="dark pointer-events-none absolute top-3 left-3 flex h-9 items-center rounded-md bg-background/90 px-3 font-medium whitespace-nowrap text-foreground transition-opacity duration-200 group-data-open/panel:opacity-0 motion-reduce:transition-none @lg:top-auto @lg:bottom-3 @lg:h-auto @lg:w-9 @lg:rotate-180 @lg:[writing-mode:vertical-rl]"
      >
        {title}
      </span>
      <div
        id={content}
        inert={!open}
        className="dark pointer-events-none absolute inset-x-3 bottom-3 translate-y-2 rounded-lg bg-background/90 p-4 text-foreground opacity-0 transition duration-200 group-data-open/panel:translate-y-0 group-data-open/panel:opacity-100 group-data-open/panel:delay-150 motion-reduce:translate-y-0 motion-reduce:transition-none @lg:right-auto @lg:max-w-sm [&_a]:pointer-events-auto [&_button]:pointer-events-auto"
      >
        <p className="font-heading text-lg font-semibold tracking-tight">{title}</p>
        {children}
      </div>
    </div>
  )
}

export { ImageAccordion, ImageAccordionItem }
