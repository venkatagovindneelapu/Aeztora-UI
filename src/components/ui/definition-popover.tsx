"use client"

import * as React from "react"
import { ArrowLeftIcon } from "lucide-react"
import { AnimatePresence, MotionConfig, motion } from "motion/react"
import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

type DefinitionEntry = {
  /** The word as it stands at the top of the explanation. */
  word: string
  /** What it means. Put `Definition` around words in here that need explaining too. */
  meaning: React.ReactNode
  /** A quiet word next to the title, such as "noun" or "tax". */
  kind?: string
  /** An example, a link or a picture under the text. */
  extra?: React.ReactNode
}

const WordsContext = React.createContext<Record<string, DefinitionEntry>>({})
/** Set inside an open explanation: goes to another word in the same box. */
const GoContext = React.createContext<((term: string) => void) | null>(null)

/** Hands the list of words to every `Definition` inside it. */
function DefinitionProvider({
  words,
  children,
}: {
  /** All explanations by a short name. */
  words: Record<string, DefinitionEntry>
  children: React.ReactNode
}) {
  return <WordsContext value={words}>{children}</WordsContext>
}

const wordStyle =
  "cursor-help rounded-xs text-inherit underline decoration-muted-foreground/70 decoration-dotted decoration-[1.5px] underline-offset-[0.22em] transition-colors outline-none hover:decoration-foreground hover:decoration-solid focus-visible:ring-3 focus-visible:ring-ring/50 data-popup-open:bg-foreground/10 data-popup-open:decoration-foreground data-popup-open:decoration-solid"

/** A word that can be explained. */
function Definition({
  term,
  side = "top",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"button">, "value"> & {
  /** Name of the word in the list. */
  term: string
  side?: React.ComponentProps<typeof PopoverContent>["side"]
}) {
  const words = React.useContext(WordsContext)
  const go = React.useContext(GoContext)
  const entry = words[term]
  const text = children ?? entry?.word

  // A word without an explanation is just a word.
  if (!entry) return <>{text}</>

  if (go) {
    return (
      <button
        type="button"
        data-slot="definition-link"
        className={cn(wordStyle, "cursor-pointer text-foreground", className)}
        {...props}
        onClick={() => go(term)}
      >
        {text}
      </button>
    )
  }

  return (
    <Popover>
      <PopoverTrigger data-slot="definition-trigger" className={cn(wordStyle, className)} {...props}>
        {text}
      </PopoverTrigger>
      <PopoverContent side={side} data-slot="definition-content" className="w-76 gap-0 overflow-hidden p-0">
        <Pages first={term} />
      </PopoverContent>
    </Popover>
  )
}

const slide = {
  enter: (way: number) => ({ x: 32 * way, opacity: 0 }),
  rest: { x: 0, opacity: 1 },
  leave: (way: number) => ({ x: -32 * way, opacity: 0 }),
}

function Pages({ first }: { first: string }) {
  const words = React.useContext(WordsContext)
  const page = React.useRef<HTMLDivElement>(null)
  const [trail, setTrail] = React.useState([first])
  const [way, setWay] = React.useState(1)
  const [height, setHeight] = React.useState<number>()

  const measure = React.useCallback((node: HTMLDivElement | null) => {
    if (!node) return
    const sizes = new ResizeObserver(() => setHeight(node.offsetHeight))
    sizes.observe(node)
    return () => sizes.disconnect()
  }, [])

  const term = trail[trail.length - 1]
  const entry = words[term]
  const before = words[trail[trail.length - 2]]

  function move(next: string[], direction: number) {
    setWay(direction)
    setTrail(next)
    // The pressed word leaves the page, so the focus moves to the box around it.
    page.current?.closest<HTMLElement>("[data-slot=definition-content]")?.focus()
  }

  return (
    <GoContext
      value={(next) => {
        // A word that was already on the way takes you back to it, so the way never runs in circles.
        const at = trail.indexOf(next)
        if (at < 0) move([...trail, next], 1)
        else if (at < trail.length - 1) move(trail.slice(0, at + 1), -1)
      }}
    >
      <MotionConfig reducedMotion="user" transition={{ type: "spring", duration: 0.32, bounce: 0 }}>
        <motion.div initial={false} animate={{ height: height ?? "auto" }} className="overflow-hidden">
          <div ref={measure} className="relative">
            <AnimatePresence initial={false} mode="popLayout" custom={way}>
              <motion.div
                key={term}
                ref={page}
                custom={way}
                variants={slide}
                initial="enter"
                animate="rest"
                exit="leave"
                aria-live="polite"
                className="grid gap-1.5 p-3.5"
              >
                <div className="flex items-baseline gap-2">
                  <PopoverTitle className="font-heading text-base">{entry.word}</PopoverTitle>
                  {entry.kind ? <span className="text-xs text-muted-foreground">{entry.kind}</span> : null}
                </div>
                <div className="leading-relaxed text-pretty text-muted-foreground">{entry.meaning}</div>
                {entry.extra ? <div className="mt-1.5">{entry.extra}</div> : null}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </MotionConfig>
      {before ? (
        <div className="border-t bg-muted/50 p-1">
          <Button
            variant="ghost"
            size="sm"
            data-slot="definition-back"
            className="w-full justify-start text-muted-foreground"
            onClick={() => move(trail.slice(0, -1), -1)}
          >
            <ArrowLeftIcon data-icon="inline-start" />
            Back to {before.word}
          </Button>
        </div>
      ) : null}
    </GoContext>
  )
}

export { Definition, DefinitionProvider, type DefinitionEntry }
