"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { SearchIcon, XIcon } from "lucide-react"

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"
import { Spinner } from "@/components/ui/spinner"

const noSubscribe = () => () => {}

/** False on the server and on the first render, so the page hydrates cleanly. */
function useIsMac() {
  return React.useSyncExternalStore(
    noSubscribe,
    () => /mac|iphone|ipad/i.test(navigator.userAgent),
    () => false
  )
}

function SearchInput({
  className,
  size = "default",
  value,
  defaultValue = "",
  onValueChange,
  loading = false,
  shortcut,
  placeholder = "Search",
  disabled,
  children,
  onKeyDown,
  ...props
}: Omit<
  React.ComponentProps<typeof InputGroupInput>,
  "size" | "value" | "defaultValue" | "type"
> & {
  /** Height of the box: 28, 32 or 36px. */
  size?: "sm" | "default" | "lg"
  /** The text, when you control it. */
  value?: string
  /** The text to start with. */
  defaultValue?: string
  /** Runs on every change, and with an empty string when the field is cleared. */
  onValueChange?: (value: string) => void
  /** Swaps the search icon for a spinner while results load. */
  loading?: boolean
  /** Keys that focus the field from anywhere, such as "mod+k" or "/". Shown as a hint. */
  shortcut?: string
  /** Extra content at the end of the box, such as a result count. */
  children?: React.ReactNode
}) {
  const boxRef = React.useRef<HTMLDivElement>(null)
  const isMac = useIsMac()
  const [typed, setTyped] = React.useState(defaultValue)
  const text = value ?? typed

  const keys = shortcut?.toLowerCase().split("+") ?? []
  const key = keys.at(-1)
  const withMod = keys.includes("mod")

  React.useEffect(() => {
    if (!key || disabled) return

    const focus = (event: KeyboardEvent) => {
      const typing = (event.target as HTMLElement).closest?.(
        "input, textarea, select, [contenteditable=true]"
      )
      const pressed = withMod
        ? event.metaKey || event.ctrlKey
        : !typing && !event.metaKey && !event.ctrlKey && !event.altKey
      if (!pressed || event.key.toLowerCase() !== key) return

      event.preventDefault()
      boxRef.current?.querySelector("input")?.select()
    }

    window.addEventListener("keydown", focus)
    return () => window.removeEventListener("keydown", focus)
  }, [key, withMod, disabled])

  const update = (next: string) => {
    setTyped(next)
    onValueChange?.(next)
  }

  const clear = () => {
    update("")
    boxRef.current?.querySelector("input")?.focus()
  }

  return (
    <InputGroup ref={boxRef} size={size} className={className}>
      <InputGroupInput
        type="search"
        placeholder={placeholder}
        aria-label={props["aria-label"] ?? (props.id ? undefined : placeholder)}
        aria-keyshortcuts={
          key ? (withMod ? `Meta+${key} Control+${key}` : key) : undefined
        }
        aria-busy={loading || undefined}
        autoComplete="off"
        spellCheck={false}
        disabled={disabled}
        value={text}
        onChange={(event) => update(event.target.value)}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          // The first Escape clears the text. The next one is left for a dialog or menu.
          if (event.key === "Escape" && text) {
            event.preventDefault()
            event.stopPropagation()
            clear()
          }
        }}
        className="[&::-webkit-search-cancel-button]:hidden"
        {...props}
      />
      <InputGroupAddon>{loading ? <Spinner /> : <SearchIcon />}</InputGroupAddon>
      {children || text || shortcut ? (
        <InputGroupAddon align="inline-end">
          {children}
          {text ? (
            <InputGroupButton
              size="icon-xs"
              aria-label="Clear search"
              disabled={disabled}
              onClick={clear}
            >
              <XIcon />
            </InputGroupButton>
          ) : key ? (
            <Kbd
              aria-hidden="true"
              className={cn(
                "group-focus-within/input-group:hidden pointer-coarse:hidden",
                size === "sm" && "h-4.5"
              )}
            >
              {withMod ? (isMac ? "⌘" : "Ctrl ") : null}
              {key.toUpperCase()}
            </Kbd>
          ) : null}
        </InputGroupAddon>
      ) : null}
    </InputGroup>
  )
}

export { SearchInput }
