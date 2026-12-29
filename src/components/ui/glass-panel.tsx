import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const glassPanelVariants = cva(
  [
    "relative isolate rounded-xl text-foreground shadow-floating",
    // The lit edge: bright where the light comes from, gone in the middle, a trace at the far corner.
    "before:pointer-events-none before:absolute before:inset-0 before:z-1 before:rounded-[inherit] before:p-px before:content-['']",
    "before:[mask:linear-gradient(black_0_0)_content-box_exclude,linear-gradient(black_0_0)]",
    "before:bg-[linear-gradient(var(--glass-angle),var(--glass-edge)_0%,color-mix(in_oklab,var(--glass-edge)_30%,transparent)_30%,color-mix(in_oklab,var(--glass-edge)_16%,transparent)_65%,color-mix(in_oklab,var(--glass-edge)_55%,transparent)_100%)]",
    // A sheen on the surface itself, under the content.
    "after:pointer-events-none after:absolute after:inset-0 after:-z-1 after:rounded-[inherit] after:content-['']",
    "after:bg-[linear-gradient(var(--glass-angle),color-mix(in_oklab,var(--glass-edge)_22%,transparent)_0%,transparent_45%)]",
    "[--glass-edge:oklch(1_0_0/0.9)] dark:[--glass-edge:oklch(1_0_0/0.42)]",
    // Some people ask for less see-through. They get a plain surface.
    "[@media(prefers-reduced-transparency:reduce)]:bg-background [@media(prefers-reduced-transparency:reduce)]:backdrop-filter-none",
  ],
  {
    variants: {
      /** How much of the picture comes through. */
      clarity: {
        clear: "bg-background/40 backdrop-blur-md backdrop-saturate-150",
        soft: "bg-background/65 backdrop-blur-xl backdrop-saturate-150",
        solid: "bg-background/85 backdrop-blur-2xl backdrop-saturate-125",
      },
      /** The corner the light comes from. */
      light: {
        "top-left": "[--glass-angle:135deg]",
        top: "[--glass-angle:180deg]",
        "top-right": "[--glass-angle:225deg]",
      },
    },
    defaultVariants: { clarity: "soft", light: "top-left" },
  }
)

/** A sheet of frosted glass. It needs something behind it, such as a photo. Use `render` to make it a nav, a form or a link. */
function GlassPanel({
  clarity,
  light,
  className,
  render,
  ...props
}: useRender.ComponentProps<"div"> & VariantProps<typeof glassPanelVariants>) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">({ className: cn(glassPanelVariants({ clarity, light }), className) }, props),
    render,
    state: { slot: "glass-panel" },
  })
}

export { GlassPanel, glassPanelVariants }
