"use client"

import * as React from "react"
import { CheckIcon, PencilLineIcon, SendIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { useWait } from "./use-wait"

const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/** The address is set as large as the page allows, because that is how people find the mistake in it. */
export function BannerConfirmEmail() {
  const calm = useReducedMotion()
  const id = React.useId()
  const field = React.useRef<HTMLInputElement>(null)
  const [address, setAddress] = React.useState("mira.okafor@harborview.example")
  const [draft, setDraft] = React.useState<string | null>(null)
  const [wrong, setWrong] = React.useState(false)
  const [note, setNote] = React.useState("We sent a link to this address at 9:12.")
  const { left, share, start } = useWait(30)
  const editing = draft !== null
  const text = draft ?? address

  const send = (to: string) => {
    setNote(to === address ? "Sent again. Look in the folder for unwanted mail too." : "Corrected. The new link is on its way.")
    start()
  }

  const save = (event: React.FormEvent) => {
    event.preventDefault()
    if (draft === null) return
    const next = draft.trim()
    if (!pattern.test(next)) return setWrong(true)
    setDraft(null)
    setWrong(false)
    if (next !== address) {
      send(next)
      setAddress(next)
    }
  }

  const edit = () => {
    setDraft(address)
    requestAnimationFrame(() => {
      field.current?.focus()
      field.current?.setSelectionRange(address.length, address.length)
    })
  }

  return (
    <section aria-label="Confirm your email address" className="@container relative w-full overflow-hidden border-b bg-background text-foreground">
      <form onSubmit={save} noValidate className="mx-auto max-w-7xl px-4 pt-5 pb-5 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-sm">
          <label htmlFor={`${id}-mail`} className="font-medium">
            Is this your address? Please open the link we sent there.
          </label>
          <span className="text-muted-foreground tabular-nums max-sm:hidden">You can use Fieldbook for 7 days without it</span>
        </div>

        <div className="relative mt-2 mb-3">
          <input
            ref={field}
            id={`${id}-mail`}
            type="text"
            inputMode="email"
            autoCapitalize="none"
            autoComplete="email"
            spellCheck={false}
            readOnly={!editing}
            aria-invalid={wrong || undefined}
            aria-describedby={`${id}-note`}
            value={text}
            onChange={(event) => {
              setDraft(event.target.value)
              setWrong(false)
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setDraft(null)
                setWrong(false)
              }
            }}
            // The letters shrink with the length of the address, so the whole of it is always in sight.
            style={{ fontSize: `min(6rem, calc((100cqw - 3rem) / ${Math.max(12, text.length) * 0.575}))` }}
            className="block w-full bg-transparent py-1 font-heading leading-[1.2] font-semibold tracking-tight outline-none"
          />
          <span aria-hidden className={cn("absolute inset-x-0 bottom-0 h-0.5 origin-left transition-[scale,background-color] duration-300 ease-out motion-reduce:transition-none", editing || wrong ? "scale-x-100" : "scale-x-0", wrong ? "bg-destructive" : "bg-brand")} />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {editing ? (
            <>
              {/* The keys keep the edit button from turning into the submit button during its own click. */}
              <Button key="save" type="submit">
                <CheckIcon />
                Save and send
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setDraft(null)
                  setWrong(false)
                }}
              >
                Leave it as it was
              </Button>
            </>
          ) : (
            <>
              <Button key="edit" type="button" variant="outline" onClick={edit}>
                <PencilLineIcon />
                There is a mistake in it
              </Button>
              <Button type="button" variant="ghost" disabled={left > 0} focusableWhenDisabled onClick={() => send(address)}>
                <SendIcon />
                {left > 0 ? `Again in ${left} s` : "Send it again"}
              </Button>
            </>
          )}
          <p id={`${id}-note`} role="status" className={cn("text-sm text-pretty sm:ml-auto", wrong ? "text-destructive" : "text-muted-foreground")}>
            {wrong ? "An address looks like name@company.example." : editing ? "Press Escape to leave it as it was." : note}
          </p>
        </div>
      </form>
      {/* The wait before another mail can be sent, as a line that runs out. */}
      <span
        aria-hidden
        className={cn("absolute bottom-0 left-0 h-0.5 w-full origin-left bg-brand", !calm && "transition-transform duration-1000 ease-linear")}
        style={{ transform: `scaleX(${share})` }}
      />
    </section>
  )
}
