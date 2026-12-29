"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { CheckIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"

const CloseContext = React.createContext<() => void>(() => {})

/** A dialog for things that cannot be undone. */
function TypeToConfirm({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  children,
}: {
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children: React.ReactNode
}) {
  const [inner, setInner] = React.useState(defaultOpen)
  function change(next: boolean) {
    setInner(next)
    onOpenChange?.(next)
  }

  return (
    <CloseContext value={() => change(false)}>
      <Dialog open={openProp ?? inner} onOpenChange={change}>
        {children}
      </Dialog>
    </CloseContext>
  )
}

/** The button that asks. Pass your own button through `render`. */
function TypeToConfirmTrigger(props: DialogPrimitive.Trigger.Props) {
  return <DialogPrimitive.Trigger data-slot="type-to-confirm-trigger" {...props} />
}

/** The question. Everything in it starts fresh each time it opens. */
function TypeToConfirmContent({
  title,
  description,
  phrase,
  label = "Type the name to go on",
  confirmText = "Delete for good",
  cancelText = "Keep it",
  wait = 0,
  onConfirm,
  errorText = "That did not work. Nothing was deleted. Try again.",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof DialogContent>, "title"> &
  ConfirmProps & {
    /** The question. Name the thing: "Delete atlas-production?" */
    title: React.ReactNode
    /** One or two sentences about what is lost. */
    description?: React.ReactNode
  }) {
  return (
    <DialogContent
      role="alertdialog"
      data-slot="type-to-confirm-content"
      className={cn("sm:max-w-md", className)}
      {...props}
    >
      <div className="grid gap-1.5">
        <DialogTitle>{title}</DialogTitle>
        {description ? (
          <DialogDescription>{description}</DialogDescription>
        ) : null}
      </div>
      {children}
      <ConfirmForm
        phrase={phrase}
        label={label}
        confirmText={confirmText}
        cancelText={cancelText}
        wait={wait}
        onConfirm={onConfirm}
        errorText={errorText}
      />
    </DialogContent>
  )
}

type ConfirmProps = {
  /** What has to be typed, letter by letter. */
  phrase: string
  /** The words above the letters. */
  label?: string
  confirmText?: string
  cancelText?: string
  /** Seconds the button stays shut after opening, whatever is typed. */
  wait?: number
  /** Runs on the last press. Return a promise and the button waits for it. If it fails, the error shows here. */
  onConfirm?: () => void | Promise<unknown>
  /** Shown when `onConfirm` fails. An Error with a message shows that message. */
  errorText?: string
}

function ConfirmForm({
  phrase,
  label,
  confirmText,
  cancelText,
  wait = 0,
  onConfirm,
  errorText,
}: ConfirmProps) {
  const close = React.useContext(CloseContext)
  const id = React.useId()
  const [typed, setTyped] = React.useState("")
  const [left, setLeft] = React.useState(wait)
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState("")

  React.useEffect(() => {
    if (left <= 0) return
    const timer = setTimeout(() => setLeft(left - 1), 1000)
    return () => clearTimeout(timer)
  }, [left])

  const letters = [...phrase]
  const given = [...typed]
  const wrong = given.findIndex((letter, index) => letter !== letters[index])
  const right = wrong < 0 ? given.length : wrong
  const matches = typed === phrase
  const ready = matches && left <= 0

  async function confirm(event: React.FormEvent) {
    event.preventDefault()
    if (!ready || pending) return
    setError("")
    try {
      const work = onConfirm?.()
      if (work instanceof Promise) {
        setPending(true)
        await work
      }
      close()
    } catch (reason) {
      setError((reason instanceof Error && reason.message) || errorText || "")
    } finally {
      setPending(false)
    }
  }

  return (
    <form onSubmit={confirm} className="grid gap-4">
      <div className="grid gap-2">
        <label htmlFor={id} className="font-medium">
          {label}
        </label>
        <p
          data-slot="type-to-confirm-phrase"
          className="flex flex-wrap gap-y-1 rounded-lg bg-muted px-3 py-2.5 font-mono text-base select-none"
        >
          <span className="sr-only">{phrase}</span>
          {letters.map((letter, index) => (
            <span
              key={index}
              aria-hidden
              className={cn(
                "border-b-2 border-foreground/15 text-muted-foreground transition-colors duration-150",
                index < right && "border-foreground text-foreground",
                index === wrong && "border-destructive bg-destructive/15 text-destructive"
              )}
            >
              {letter === " " ? "\u00a0" : letter}
            </span>
          ))}
          <CheckIcon
            aria-hidden
            className={cn(
              "ml-auto size-4 self-center text-foreground transition-[opacity,scale] duration-200 motion-reduce:transition-opacity",
              !matches && "scale-50 opacity-0"
            )}
          />
        </p>
        <Input
          id={id}
          size="lg"
          value={typed}
          onChange={(event) => setTyped(event.target.value)}
          // Copying the name would skip the moment of thought this box is for.
          onPaste={(event) => event.preventDefault()}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          disabled={pending}
          aria-invalid={wrong >= 0 || undefined}
          aria-describedby={`${id}-state`}
          className="font-mono"
        />
        <p id={`${id}-state`} aria-live="polite" className="sr-only">
          {matches ? "The name is right." : wrong >= 0 ? "That does not match the name." : ""}
        </p>
        {error ? (
          <p role="alert" className="text-destructive">
            {error}
          </p>
        ) : null}
      </div>
      <DialogFooter>
        <DialogPrimitive.Close
          disabled={pending}
          render={<Button variant="outline" />}
        >
          {cancelText}
        </DialogPrimitive.Close>
        <Button
          type="submit"
          disabled={!ready || pending}
          aria-busy={pending || undefined}
          className="relative overflow-hidden bg-destructive text-background hover:bg-destructive/90 focus-visible:ring-destructive/30"
        >
          <span className={cn("tabular-nums", pending && "opacity-0")}>
            {confirmText}
            {left > 0 ? ` (${left})` : ""}
          </span>
          {pending ? <Spinner className="absolute size-4" /> : null}
        </Button>
      </DialogFooter>
    </form>
  )
}

export { TypeToConfirm, TypeToConfirmContent, TypeToConfirmTrigger }
