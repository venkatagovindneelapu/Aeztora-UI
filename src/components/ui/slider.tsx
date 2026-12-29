"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"
import { cn } from "@/lib/utils"

type SliderMark = number | { value: number; label?: React.ReactNode }

/** Moves a mark to the centre of the thumb, which stops half a thumb before each end of the track. */
function markOffset(position: number) {
  return `calc(${position * 100}% + ${0.5 - position} * var(--thumb-size))`
}

function toMarks(marks: boolean | SliderMark[] | undefined, min: number, max: number, step: number) {
  if (!marks) return []
  if (marks === true) {
    const count = Math.min(Math.floor((max - min) / step), 100)
    return Array.from({ length: count + 1 }, (_, i) => ({ value: min + i * step, label: undefined }))
  }
  return marks.map((mark) => (typeof mark === "number" ? { value: mark, label: undefined } : mark))
}

function Slider({
  className,
  children,
  defaultValue,
  value,
  min = 0,
  max = 100,
  step = 1,
  marks,
  valueLabel,
  formatValue,
  thumbLabels,
  "aria-label": ariaLabel,
  ...props
}: SliderPrimitive.Root.Props & {
  /** Ticks beside the track. `true` draws one per step. Pass numbers, or `{ value, label }`, to choose them. */
  marks?: boolean | SliderMark[]
  /** Shows the value next to the thumb: only while it is in use, or always. */
  valueLabel?: "active" | "always"
  /** Turns a value into the words shown next to the thumb and read by screen readers. */
  formatValue?: (value: number) => string
  /** A name for each thumb, read by screen readers. Give one per thumb when there are several. */
  thumbLabels?: string[]
}) {
  const current = value ?? defaultValue
  const count = Array.isArray(current) ? current.length : 1
  const ticks = toMarks(marks, min, max, step)
  const hasTickLabels = ticks.some((tick) => tick.label != null)

  return (
    <SliderPrimitive.Root
      className={cn(
        "flex [--thumb-size:--spacing(4)] data-horizontal:w-full data-horizontal:flex-wrap data-horizontal:items-center data-horizontal:gap-2 data-vertical:h-full data-vertical:w-fit data-vertical:flex-col data-vertical:items-center data-vertical:gap-3",
        className
      )}
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      step={step}
      thumbAlignment="edge"
      aria-label={ariaLabel}
      {...props}
    >
      {children}
      <SliderPrimitive.Control
        data-value-label={valueLabel}
        data-ticks={ticks.length ? (hasTickLabels ? "labels" : "lines") : undefined}
        className="relative flex touch-none items-center select-none data-disabled:opacity-50 data-horizontal:h-4 data-horizontal:w-full data-horizontal:data-[ticks=labels]:mb-7 data-horizontal:data-[ticks=lines]:mb-2.5 data-horizontal:data-[value-label=always]:mt-7 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-4 data-vertical:flex-col data-vertical:data-[ticks=labels]:mr-12"
      >
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative grow overflow-hidden rounded-full bg-foreground/10 select-none data-horizontal:h-1.5 data-horizontal:w-full data-vertical:h-full data-vertical:w-1.5"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="bg-primary select-none data-horizontal:h-full data-vertical:w-full"
          />
        </SliderPrimitive.Track>
        {ticks.length ? (
          <SliderPrimitive.Value
            data-slot="slider-marks"
            aria-hidden
            render={<div />}
            className="absolute text-xs text-muted-foreground data-horizontal:inset-x-0 data-horizontal:top-full data-vertical:inset-y-0 data-vertical:left-full"
          >
            {(_, values) =>
              ticks.map((tick) => {
                const position = (tick.value - min) / (max - min)
                const from = values.length > 1 ? Math.min(...values) : min
                const filled = tick.value >= from && tick.value <= Math.max(...values)
                const vertical = props.orientation === "vertical"
                return (
                  <span
                    key={tick.value}
                    data-slot="slider-mark"
                    data-filled={filled}
                    data-current={values.includes(tick.value)}
                    style={vertical ? { bottom: markOffset(position) } : { left: markOffset(position) }}
                    className="group/mark absolute"
                  >
                    <span
                      className={cn(
                        "absolute rounded-full bg-foreground/20 transition-colors group-data-[filled=true]/mark:bg-foreground/60",
                        vertical ? "left-1 h-px w-1.5" : "top-1 h-1.5 w-px -translate-x-1/2"
                      )}
                    />
                    {tick.label != null ? (
                      <span
                        className={cn(
                          "absolute leading-4 whitespace-nowrap transition-colors group-data-[current=true]/mark:text-foreground",
                          vertical ? "left-4 translate-y-1/2 bottom-0" : "top-3.5"
                        )}
                        style={
                          vertical
                            ? undefined
                            : {
                                // The outer labels stay inside the track; the rest are centred on their tick.
                                translate:
                                  position <= 0
                                    ? "max(-50%, calc(var(--thumb-size) / -2))"
                                    : position >= 1
                                      ? "min(-50%, calc(var(--thumb-size) / 2 - 100%))"
                                      : "-50%",
                              }
                        }
                      >
                        {tick.label}
                      </span>
                    ) : null}
                  </span>
                )
              })
            }
          </SliderPrimitive.Value>
        ) : null}
        {Array.from({ length: count }, (_, index) => (
          <SliderPrimitive.Thumb
            data-slot="slider-thumb"
            key={index}
            index={index}
            aria-label={
              thumbLabels?.[index] ??
              (ariaLabel && count > 1
                ? `${ariaLabel}, ${index === 0 ? "lowest" : index === count - 1 ? "highest" : index + 1}`
                : ariaLabel)
            }
            getAriaValueText={formatValue ? (_, thumbValue) => formatValue(thumbValue) : undefined}
            className="group/thumb relative block size-(--thumb-size) shrink-0 rounded-full border border-primary bg-background shadow-control ring-ring/50 transition-[color,box-shadow] select-none after:absolute after:-inset-2 hover:ring-3 hover:ring-foreground/10 has-focus-visible:border-ring has-focus-visible:ring-3 has-focus-visible:ring-ring/50 data-disabled:pointer-events-none data-dragging:cursor-grabbing"
          >
            {valueLabel ? (
              <SliderPrimitive.Value
                data-slot="slider-value-label"
                aria-hidden
                render={<span />}
                className={cn(
                  "pointer-events-none absolute z-10 rounded-sm bg-foreground px-1.5 text-xs leading-5 font-medium whitespace-nowrap text-background tabular-nums",
                  "data-horizontal:bottom-full data-horizontal:left-1/2 data-horizontal:mb-1.5 data-horizontal:-translate-x-1/2",
                  "data-vertical:top-1/2 data-vertical:right-full data-vertical:mr-1.5 data-vertical:-translate-y-1/2",
                  valueLabel === "active" &&
                    "scale-95 opacity-0 transition-[opacity,scale] duration-150 group-hover/thumb:scale-100 group-hover/thumb:opacity-100 group-has-focus-visible/thumb:scale-100 group-has-focus-visible/thumb:opacity-100 group-data-dragging/thumb:scale-100 group-data-dragging/thumb:opacity-100 motion-reduce:transition-none"
                )}
              >
                {(formatted, values) => (formatValue ? formatValue(values[index]) : formatted[index])}
              </SliderPrimitive.Value>
            ) : null}
          </SliderPrimitive.Thumb>
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

/** The name of the slider. Place it inside `Slider`; it also names the thumb for screen readers. */
function SliderLabel({ className, ...props }: SliderPrimitive.Label.Props) {
  return (
    <SliderPrimitive.Label
      data-slot="slider-label"
      className={cn("text-sm leading-none font-medium select-none", className)}
      {...props}
    />
  )
}

/** The current value as text. Place it inside `Slider`, after `SliderLabel`. */
function SliderValue({ className, ...props }: SliderPrimitive.Value.Props) {
  return (
    <SliderPrimitive.Value
      data-slot="slider-value"
      className={cn(
        "ml-auto text-sm leading-none text-muted-foreground tabular-nums",
        className
      )}
      {...props}
    />
  )
}

export { Slider, SliderLabel, SliderValue }
