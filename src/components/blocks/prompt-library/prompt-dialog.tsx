"use client"

import * as React from "react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { blanksOf, problemIn } from "./blanks"
import { tags, type Prompt, type Tag } from "./data"
import type { Draft } from "./use-prompts"

export function PromptDialog({
  open,
  prompt,
  taken,
  onOpenChange,
  onSave,
}: {
  open: boolean
  /** The prompt to change. Leave it out for a new one. */
  prompt?: Prompt
  /** Names that other prompts have. */
  taken: string[]
  onOpenChange: (open: boolean) => void
  onSave: (draft: Draft) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="lg">
        <DialogHeader>
          <DialogTitle>{prompt ? "Edit prompt" : "New prompt"}</DialogTitle>
          <DialogDescription>Everyone at the practice can use it.</DialogDescription>
        </DialogHeader>
        <PromptForm key={prompt?.id ?? "new"} prompt={prompt} taken={taken} onSave={onSave} />
      </DialogContent>
    </Dialog>
  )
}

function PromptForm({ prompt, taken, onSave }: { prompt?: Prompt; taken: string[]; onSave: (draft: Draft) => void }) {
  const id = React.useId()
  const [name, setName] = React.useState(prompt?.name ?? "")
  const [tag, setTag] = React.useState<Tag>(prompt?.tag ?? "Owners")
  const [text, setText] = React.useState(prompt?.text ?? "")
  const [tried, setTried] = React.useState(false)
  const blanks = blanksOf(text)

  const nameProblem = !name.trim()
    ? "Give the prompt a name."
    : taken.includes(name.trim().toLowerCase())
      ? "Another prompt has this name. Choose a different one."
      : null
  const textProblem = problemIn(text)

  return (
    <>
      <DialogBody>
        <form
          id={`${id}-form`}
          noValidate
          onSubmit={(event) => {
            event.preventDefault()
            if (nameProblem || textProblem) {
              setTried(true)
              document.getElementById(nameProblem ? `${id}-name` : `${id}-text`)?.focus()
            } else onSave({ name: name.trim(), tag, text: text.trim() })
          }}
        >
          <FieldGroup className="gap-5">
            <Field data-invalid={(tried && !!nameProblem) || undefined}>
              <FieldLabel htmlFor={`${id}-name`}>Name</FieldLabel>
              <Input
                id={`${id}-name`}
                value={name}
                placeholder="Reminder for a booster"
                aria-invalid={(tried && !!nameProblem) || undefined}
                aria-describedby={`${id}-name-error`}
                onChange={(event) => setName(event.target.value)}
              />
              {tried && nameProblem && <FieldError id={`${id}-name-error`}>{nameProblem}</FieldError>}
            </Field>
            <Field>
              <FieldLabel id={`${id}-tag`}>Used for</FieldLabel>
              <ToggleGroup required variant="tray" aria-labelledby={`${id}-tag`} className="w-fit!" value={[tag]} onValueChange={([next]) => setTag(next as Tag)}>
                {tags.map((item) => (
                  <ToggleGroupItem key={item} value={item}>
                    {item}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </Field>
            <Field data-invalid={(tried && !!textProblem) || undefined}>
              <FieldLabel htmlFor={`${id}-text`}>Prompt</FieldLabel>
              <Textarea
                id={`${id}-text`}
                value={text}
                placeholder="Write a reminder to {{owner}} that {{pet}} needs a booster."
                aria-invalid={(tried && !!textProblem) || undefined}
                aria-describedby={`${id}-help ${id}-text-error`}
                className="max-h-64 min-h-32 leading-6"
                onChange={(event) => setText(event.target.value)}
              />
              {tried && textProblem && <FieldError id={`${id}-text-error`}>{textProblem}</FieldError>}
              <FieldDescription id={`${id}-help`}>
                Write <Code>{"{{owner}}"}</Code> for a blank and <Code>{"{{tone: calm | warm}}"}</Code> for a blank with choices.
              </FieldDescription>
              {blanks.length > 0 && (
                <ul aria-label="Blanks in this prompt" className="flex flex-wrap gap-1.5">
                  {blanks.map((blank) => (
                    <li key={blank.name}>
                      <Badge variant="outline">
                        {blank.name}
                        {blank.choices && <span className="font-normal text-muted-foreground">{blank.choices.length} choices</span>}
                      </Badge>
                    </li>
                  ))}
                </ul>
              )}
            </Field>
          </FieldGroup>
        </form>
      </DialogBody>
      <DialogFooter>
        <DialogClose render={<Button variant="outline" />}>Cancel</DialogClose>
        <Button type="submit" form={`${id}-form`}>
          {prompt ? "Save changes" : "Add prompt"}
        </Button>
      </DialogFooter>
    </>
  )
}

const Code = ({ children }: { children: string }) => (
  <code className="rounded-sm bg-muted px-1 py-0.5 font-mono text-xs whitespace-nowrap text-foreground">{children}</code>
)
