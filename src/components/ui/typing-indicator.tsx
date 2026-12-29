"use client"

import * as React from "react"
import { AnimatePresence, motion, useInView } from "motion/react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

type TypingPerson = {
  /** Full name. The sentence uses the first word. */
  name: string
  /** Address of the photo. */
  src?: string
}

const first = (person: TypingPerson) => person.name.split(" ")[0]

/** "Mira is typing", "Mira and Jonas are typing", "Mira, Jonas and 3 others are typing". */
function typingSentence(people: TypingPerson[], verb = "typing") {
  const names = people.map(first)
  if (names.length === 0) return ""
  if (names.length === 1) return `${names[0]} is ${verb}`
  if (names.length === 2) return `${names[0]} and ${names[1]} are ${verb}`
  if (names.length === 3)
    return `${names[0]}, ${names[1]} and ${names[2]} are ${verb}`
  return `${names[0]}, ${names[1]} and ${names.length - 2} others are ${verb}`
}

/** Three dots that pass a small wave along. They stand still off screen and for people who ask for less movement. */
function TypingDots({ className, ...props }: React.ComponentProps<"span">) {
  const ref = React.useRef<HTMLSpanElement>(null)
  const inView = useInView(ref)
  const calm = useReducedMotion()
  const moving = inView && !calm
  return (
    <span
      ref={ref}
      aria-hidden
      data-slot="typing-dots"
      className={cn("inline-flex h-4 items-center gap-1", className)}
      {...props}
    >
      {[0, 1, 2].map((dot) => (
        <motion.span
          key={dot}
          className="size-1.5 rounded-full bg-current"
          initial={{ opacity: 0.45 }}
          animate={
            moving
              ? { y: [0, -4, 0, 0], opacity: [0.45, 1, 0.45, 0.45] }
              : { y: 0, opacity: 0.45 + dot * 0.25 }
          }
          transition={
            moving
              ? {
                  duration: 1.3,
                  times: [0, 0.22, 0.46, 1],
                  repeat: Infinity,
                  delay: dot * 0.14,
                  ease: "easeInOut",
                }
              : { duration: 0 }
          }
        />
      ))}
    </span>
  )
}

/** Faces of the people who type. They slide in from the left and make room for each other. */
function TypingFaces({
  people,
  max,
  size,
}: {
  people: TypingPerson[]
  max: number
  size: "sm" | "default"
}) {
  const calm = useReducedMotion()
  return (
    <span aria-hidden className="flex shrink-0 items-center">
      <AnimatePresence initial={false} mode="popLayout">
        {people.slice(0, max).map((person, index) => (
          <motion.span
            key={person.name}
            layout={calm ? false : "position"}
            initial={{ scale: calm ? 1 : 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: calm ? 1 : 0.3, opacity: 0 }}
            transition={{ type: "spring", stiffness: 480, damping: 30 }}
            style={{ zIndex: max - index }}
            className={cn("relative rounded-full", index > 0 && "-ml-2")}
          >
            <Avatar
              size={size}
              className="ring-2 ring-[color:var(--avatar-surface,var(--background))]"
            >
              {person.src ? <AvatarImage src={person.src} alt="" /> : null}
              <AvatarFallback>{person.name.charAt(0)}</AvatarFallback>
            </Avatar>
          </motion.span>
        ))}
      </AnimatePresence>
    </span>
  )
}

/** Says who is typing right now. It keeps its height when nobody is, so the page stays where it is. */
function TypingIndicator({
  people,
  variant = "line",
  verb = "typing",
  max = 3,
  keepSpace = true,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** Who is typing. An empty list shows nothing. */
  people: TypingPerson[]
  /** `line` has faces and a sentence, `bubble` stands like a message, `text` is only the words and the dots. */
  variant?: "line" | "bubble" | "text"
  /** What they are doing, such as "typing" or "recording". */
  verb?: string
  /** How many faces to show. */
  max?: number
  /** Keep the empty space while nobody is typing. */
  keepSpace?: boolean
}) {
  const calm = useReducedMotion()
  const sentence = typingSentence(people, verb)
  const bubble = variant === "bubble"

  return (
    <div
      role="status"
      data-slot="typing-indicator"
      data-variant={variant}
      className={cn(
        "flex min-w-0 text-sm",
        keepSpace && (bubble ? "min-h-15" : variant === "line" ? "min-h-7" : "min-h-5"),
        className
      )}
      {...props}
    >
      <AnimatePresence initial={false}>
        {people.length ? (
          <motion.div
            key="typing"
            initial={{ opacity: 0, y: calm ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: calm ? 0 : 4 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className={cn(
              "flex min-w-0 gap-2",
              bubble ? "items-end" : "items-center"
            )}
          >
            {variant === "text" ? null : (
              <TypingFaces
                people={people}
                max={max}
                size={bubble ? "default" : "sm"}
              />
            )}
            {bubble ? (
              <span className="flex min-w-0 flex-col items-start gap-1.5">
                <span className="truncate px-0.5 text-xs text-muted-foreground">
                  {sentence}
                </span>
                <span className="flex h-9 items-center rounded-xl bg-secondary px-3.5 text-foreground">
                  <TypingDots />
                </span>
              </span>
            ) : (
              <>
                <span
                  className={cn(
                    "min-w-0 truncate",
                    variant === "text" ? "text-brand" : "text-muted-foreground"
                  )}
                >
                  {sentence}
                </span>
                <TypingDots
                  className={cn(
                    "[&>span]:size-1",
                    variant === "text" ? "text-brand" : "text-foreground"
                  )}
                />
              </>
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

export { TypingIndicator, TypingDots, typingSentence, type TypingPerson }
