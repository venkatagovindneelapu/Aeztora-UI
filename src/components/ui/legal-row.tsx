"use client"

import * as React from "react"
import { Popover } from "@base-ui/react/popover"
import { CookieIcon } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

const item =
  "relative flex min-h-8 items-center px-3 before:absolute before:inset-y-2.5 before:left-0 before:w-px before:bg-border"
const press =
  "rounded-sm underline-offset-4 outline-none transition-colors hover:text-foreground hover:underline focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring"

/**
 * Small print in one row. Every part carries its divider on the left and the row is cut there,
 * so a part that moves to the next line leaves no loose divider behind. Centred rows have none.
 */
function LegalRow({
  owner,
  since,
  year,
  align = "start",
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Who holds the copyright. */
  owner?: string
  /** The first year, shown as a range with `year`. */
  since?: number
  year?: number
  align?: "start" | "center"
}) {
  return (
    <div data-slot="legal-row" className={cn("overflow-hidden text-xs text-muted-foreground", className)} {...props}>
      <div className={cn("-ml-3 flex flex-wrap items-center [clip-path:inset(0_0_0_1px)]", align === "center" && "ml-0 justify-center *:before:hidden")}>
        {owner ? (
          <p className={cn(item, "tabular-nums")}>
            {"\u00a9 "}
            {since && year && since !== year ? `${since} to ${year}` : year} {owner}
          </p>
        ) : null}
        {children}
      </div>
    </div>
  )
}

function LegalLink({ className, ...props }: React.ComponentProps<"a">) {
  return (
    <span data-slot="legal-link" className={item}>
      <a className={cn(press, "py-1", className)} {...props} />
    </span>
  )
}

type CookieKind = {
  id: string
  name: string
  /** What it is for, in one short line. */
  note?: string
  /** Always on, such as sign-in cookies. */
  required?: boolean
}

/** The way back to the cookie choice. The link itself says what is chosen now. */
function LegalCookies({
  kinds,
  value,
  defaultValue = [],
  onValueChange,
  label = "Cookies",
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "children" | "value" | "defaultValue"> & {
  kinds: CookieKind[]
  /** Ids of the optional kinds that are allowed. Use with `onValueChange`. */
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  label?: string
}) {
  const [inner, setInner] = React.useState(defaultValue)
  const allowed = value ?? inner
  const optional = kinds.filter((kind) => !kind.required)
  const on = optional.filter((kind) => allowed.includes(kind.id))
  const words =
    on.length === 0 ? "only what is needed" : on.length === optional.length ? "all allowed" : on.map((kind) => kind.name.toLowerCase()).join(", ")

  const change = (id: string, checked: boolean) => {
    const next = checked ? [...allowed, id] : allowed.filter((one) => one !== id)
    setInner(next)
    onValueChange?.(next)
  }

  return (
    <span data-slot="legal-cookies" className={item}>
      <Popover.Root>
        <Popover.Trigger className={cn(press, "inline-flex items-center gap-1.5 py-1 text-left data-popup-open:text-foreground", className)} {...props}>
          <CookieIcon aria-hidden className="size-3.5 shrink-0" />
          <span>
            {label}: <span className="text-foreground">{words}</span>
          </span>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner side="top" align="end" sideOffset={6} collisionPadding={8} className="isolate z-50">
            <Popover.Popup className="w-72 max-w-(--available-width) origin-(--transform-origin) rounded-lg bg-popover text-sm text-popover-foreground shadow-floating ring-1 ring-foreground/10 outline-none duration-150 data-open:animate-in data-open:fade-in-0 motion-safe:data-open:slide-in-from-bottom-1 data-closed:animate-out data-closed:fade-out-0">
              <Popover.Title className="border-b px-3 py-2 text-sm font-medium">{label}</Popover.Title>
              <ul className="divide-y">
                {kinds.map((kind) => (
                  <li key={kind.id}>
                    <label className="flex items-center gap-3 px-3 py-2.5">
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">{kind.name}</span>
                        {kind.note ? <span className="block text-xs text-muted-foreground">{kind.note}</span> : null}
                      </span>
                      {kind.required ? (
                        <span className="text-xs text-muted-foreground">Always on</span>
                      ) : (
                        <Switch aria-label={kind.name} checked={allowed.includes(kind.id)} onCheckedChange={(checked) => change(kind.id, checked)} />
                      )}
                    </label>
                  </li>
                ))}
              </ul>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </span>
  )
}

export { LegalCookies, LegalLink, LegalRow, type CookieKind }
