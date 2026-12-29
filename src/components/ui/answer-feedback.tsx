"use client"

import * as React from "react"
import { AnimatePresence, motion } from "motion/react"
import { CheckIcon, ThumbsDownIcon, ThumbsUpIcon } from "lucide-react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Toggle } from "@/components/ui/toggle"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

type AnswerRating = "up" | "down"
type AnswerFeedbackValue = { rating: AnswerRating; reasons: string[]; note: string }

/** Two thumbs that open into a short form. The rating counts at once, the rest is extra. */
function AnswerFeedback({
  goodReasons = ["Correct", "Clear", "Right length", "Good sources"],
  badReasons = ["Not correct", "Out of date", "Too long", "Did not follow the question"],
  defaultRating,
  onRate,
  onSubmit,
  thanks = "Thank you, that helps",
  children,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "onSubmit"> & {
  /** Reasons to pick after a thumb up. */
  goodReasons?: string[]
  /** Reasons to pick after a thumb down. */
  badReasons?: string[]
  /** Start with this thumb pressed and the form open. */
  defaultRating?: AnswerRating
  /** Called as soon as a thumb is pressed, and with undefined when it is taken back. */
  onRate?: (rating: AnswerRating | undefined) => void
  /** Called when the form is sent. */
  onSubmit?: (value: AnswerFeedbackValue) => void
  /** Shown after sending. */
  thanks?: React.ReactNode
  /** Other buttons for the same row, such as copy and retry. */
  children?: React.ReactNode
}) {
  const calm = useReducedMotion()
  const field = React.useId()
  const [rating, setRating] = React.useState(defaultRating)
  const [reasons, setReasons] = React.useState<string[]>([])
  const [note, setNote] = React.useState("")
  const [sent, setSent] = React.useState(false)
  const open = rating !== undefined && !sent
  const good = rating === "up"

  function rate(next: AnswerRating, pressed: boolean) {
    const value = pressed ? next : undefined
    setRating(value)
    setReasons([])
    setSent(false)
    onRate?.(value)
  }

  const thumbs = [
    { value: "up", label: "Good answer", icon: ThumbsUpIcon, turn: -14 },
    { value: "down", label: "Bad answer", icon: ThumbsDownIcon, turn: 14 },
  ] as const

  return (
    <div data-slot="answer-feedback" className={cn("w-full min-w-0 text-sm", className)} {...props}>
      <div className="flex items-center gap-0.5">
        {children}
        {thumbs.map(({ value, label, icon: Icon, turn }) => (
          <Toggle
            key={value}
            size="icon"
            aria-label={label}
            pressed={rating === value}
            onPressedChange={(pressed) => rate(value, pressed)}
          >
            <motion.span
              initial={false}
              animate={calm || rating !== value ? { rotate: 0, y: 0 } : { rotate: [0, turn, 0], y: [0, turn / 5, 0] }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="flex"
            >
              <Icon className={cn("transition-[fill]", rating === value && "fill-current/25")} />
            </motion.span>
          </Toggle>
        ))}
        <span role="status" className="ml-1.5">
          {sent ? (
            <span className="flex animate-in items-center gap-1.5 text-muted-foreground duration-200 fade-in-0 slide-in-from-left-2 motion-reduce:animate-none">
              <CheckIcon aria-hidden className="size-4 text-success" />
              {thanks}
            </span>
          ) : null}
        </span>
      </div>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.form
            key="form"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", duration: calm ? 0 : 0.35, bounce: 0 }}
            // The side room is for the shadow and the focus ring.
            className="-mx-1 overflow-hidden px-1"
            onSubmit={(event) => {
              event.preventDefault()
              if (!rating) return
              setSent(true)
              onSubmit?.({ rating, reasons, note: note.trim() })
              setNote("")
            }}
          >
            <div className="mt-2 mb-1 rounded-xl bg-muted p-1 ring-1 ring-foreground/5">
              <fieldset className="px-3 pt-2 pb-2.5">
                <legend className="float-left mb-2.5 w-full font-medium">{good ? "What was good?" : "What went wrong?"}</legend>
                <div className="clear-both flex flex-wrap gap-1.5">
                  {(good ? goodReasons : badReasons).map((reason, index) => (
                    <motion.span
                      key={reason}
                      initial={calm ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 + index * 0.03, duration: 0.2 }}
                    >
                      <Toggle
                        variant="outline"
                        pressed={reasons.includes(reason)}
                        onPressedChange={(on) => setReasons(on ? [...reasons, reason] : reasons.filter((item) => item !== reason))}
                      >
                        {reasons.includes(reason) ? <CheckIcon aria-hidden data-icon="inline-start" /> : null}
                        {reason}
                      </Toggle>
                    </motion.span>
                  ))}
                </div>
              </fieldset>
              <div className="rounded-lg bg-card p-1 shadow-raised ring-1 ring-foreground/10">
                <label htmlFor={field} className="sr-only">
                  Tell us more
                </label>
                <Textarea
                  id={field}
                  rows={1}
                  maxRows={5}
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Tell us more, if you like"
                  className="border-transparent bg-transparent shadow-none dark:bg-transparent"
                />
                <div className="flex justify-end gap-1 p-1">
                  <Button type="button" variant="ghost" onClick={() => setSent(true)}>
                    Not now
                  </Button>
                  <Button type="submit" disabled={reasons.length === 0 && note.trim() === ""}>
                    Send
                  </Button>
                </div>
              </div>
            </div>
          </motion.form>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

export { AnswerFeedback, type AnswerFeedbackValue, type AnswerRating }
