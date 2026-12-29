"use client"

import * as React from "react"
import { ArrowLeftIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { PromptInput, PromptInputSubmit, PromptInputTextarea } from "@/components/ui/prompt-input"
import { Suggestion, Suggestions } from "@/components/ui/suggestions"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { cn } from "@/lib/utils"
import { AnswerCard } from "./answer-card"
import { explain, findAnswer, firstAnswers, ideas, sourcesOf } from "./answers"
import { LeaseView } from "./lease-view"

export function DocumentQa() {
  const [answers, setAnswers] = React.useState(firstAnswers)
  const [openId, setOpenId] = React.useState<string | null>(firstAnswers[0].id)
  const [source, setSource] = React.useState<string | null>("2.3")
  // The answer that is being written. A negative count is time spent reading.
  const [writing, setWriting] = React.useState<{ id: string; words: number } | null>(null)
  // Small screens show one side at a time.
  const [side, setSide] = React.useState("answers")

  const open = answers.find((answer) => answer.id === openId)
  const sources = open && writing?.id !== open.id ? sourcesOf(open.text) : []
  const left = ideas.filter((idea) => !answers.some((answer) => answer.question === idea))

  // Stands in for a model that writes the answer.
  React.useEffect(() => {
    if (!writing) return
    const total = answers.find((answer) => answer.id === writing.id)?.text.split(/\s+/).length ?? 0
    const timer = setTimeout(
      () => setWriting(writing.words >= total ? null : { ...writing, words: writing.words + 2 }),
      45
    )
    return () => clearTimeout(timer)
  }, [writing, answers])

  const show = (id: string) => {
    setSource(id)
    setSide("lease")
    // Wait until the document is on screen before scrolling it.
    setTimeout(() => {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      document.getElementById(`point-${id}`)?.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" })
    })
  }

  const ask = (question: string) => {
    const known = answers.find((answer) => answer.question === question)
    const id = known?.id ?? `a${Date.now()}`
    if (!known) {
      setAnswers([{ id, question, text: findAnswer(question) }, ...answers])
      setWriting({ id, words: -24 })
    }
    setOpenId(id)
    setSource(null)
    setSide("answers")
  }

  return (
    <div className="flex h-svh flex-col bg-background md:flex-row">
      <div className="flex h-12 shrink-0 items-center gap-3 border-b pr-3 pl-4 md:hidden">
        <p className="min-w-0 truncate text-sm font-medium">Unit 4 lease</p>
        <ToggleGroup
          required
          variant="tray"
          size="sm"
          aria-label="What to show"
          value={[side]}
          onValueChange={([next]) => setSide(next)}
          className="ml-auto"
        >
          <ToggleGroupItem value="answers">Answers</ToggleGroupItem>
          <ToggleGroupItem value="lease">Lease</ToggleGroupItem>
        </ToggleGroup>
      </div>

      <div className={cn("relative min-h-0 min-w-0 flex-1 md:flex", side === "lease" ? "flex" : "hidden")}>
        <LeaseView sources={sources} source={source} onExplain={(title) => ask(explain(title))} />
        {source && (
          <Button
            variant="outline"
            className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-popover shadow-floating md:hidden dark:bg-popover"
            onClick={() => setSide("answers")}
          >
            <ArrowLeftIcon data-icon="inline-start" />
            Back to the answer
          </Button>
        )}
      </div>

      <aside
        aria-label="Answers"
        className={cn(
          "min-h-0 flex-col bg-muted md:flex md:w-88 md:flex-none md:border-l lg:w-104",
          side === "answers" ? "flex flex-1" : "hidden"
        )}
      >
        <div className="flex shrink-0 flex-col gap-2.5 p-3">
          <PromptInput className="flex-row items-end p-1.5" onSend={({ text }) => ask(text)}>
            <PromptInputTextarea aria-label="Your question" placeholder="Ask about this lease" className="min-h-7 px-2 py-0.5" />
            <PromptInputSubmit aria-label="Ask" />
          </PromptInput>
          {left.length > 0 && (
            <Suggestions aria-label="Questions to ask" onPick={ask}>
              {left.map((idea) => (
                <Suggestion key={idea}>{idea}</Suggestion>
              ))}
            </Suggestions>
          )}
        </div>
        <ul aria-label="Your questions" className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto px-3 pt-0.5 pb-4">
          {answers.map((answer) => (
            <AnswerCard
              key={answer.id}
              answer={answer}
              open={answer.id === openId}
              words={writing?.id === answer.id ? Math.max(0, writing.words) : undefined}
              source={source}
              onOpen={() => {
                setOpenId(answer.id === openId ? null : answer.id)
                setSource(null)
              }}
              onSource={show}
              onRemove={() => {
                setAnswers(answers.filter((item) => item.id !== answer.id))
                setSource(null)
              }}
            />
          ))}
          {!answers.length && (
            <li className="px-3.5 py-2 text-sm text-muted-foreground">Your questions and their answers stay here.</li>
          )}
        </ul>
      </aside>
    </div>
  )
}
