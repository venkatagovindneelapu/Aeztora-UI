"use client"

import * as React from "react"
import { PencilIcon, Trash2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { CopyButton } from "@/components/ui/copy-button"
import { TrayFooter, TraySheet } from "@/components/ui/tray"
import { cn } from "@/lib/utils"
import { blanksOf, fill, listOf, partsOf, type Blank } from "./blanks"
import type { Prompt } from "./data"

/** The prompt with its blanks as fields in the running text. */
export function FillIn({
  prompt,
  values,
  onChange,
  onUse,
  onEdit,
  onRemove,
}: {
  prompt: Prompt
  values: Record<string, string>
  onChange: (values: Record<string, string>) => void
  onUse: () => void
  onEdit: () => void
  onRemove: () => void
}) {
  const sheet = React.useRef<HTMLDivElement>(null)
  const [tried, setTried] = React.useState(false)
  const blanks = blanksOf(prompt.text)
  const missing = blanks.filter((blank) => !values[blank.name]?.trim()).map((blank) => blank.name)
  const started = blanks.some((blank) => values[blank.name])

  const focusEmpty = () =>
    [...(sheet.current?.querySelectorAll<HTMLTextAreaElement | HTMLSelectElement>("textarea, select") ?? [])]
      .find((field) => !field.value.trim())
      ?.focus()

  return (
    <>
      <TraySheet ref={sheet} className="p-4 text-[0.9375rem] leading-8 whitespace-pre-line sm:px-5">
        {partsOf(prompt.text).map((part, index) =>
          typeof part === "string" ? (
            <React.Fragment key={index}>{part}</React.Fragment>
          ) : (
            <BlankField
              key={index}
              blank={part}
              value={values[part.name] ?? ""}
              invalid={tried && missing.includes(part.name)}
              onChange={(value) => onChange({ ...values, [part.name]: value })}
              onEnter={focusEmpty}
            />
          )
        )}
      </TraySheet>
      <TrayFooter className="min-h-10 flex-wrap gap-1.5 pr-1 pl-1">
        <Button variant="ghost" size="sm" className="text-foreground" onClick={onEdit}>
          <PencilIcon data-icon="inline-start" />
          Edit
        </Button>
        <Button variant="ghost" size="icon-sm" aria-label={`Delete “${prompt.name}”`} onClick={onRemove}>
          <Trash2Icon />
        </Button>
        <p role="status" className={cn("ml-auto px-1.5", tried && missing.length > 0 && "text-destructive")}>
          {!missing.length
            ? "Ready to copy"
            : tried
              ? `Fill in ${listOf(missing)} first.`
              : `${missing.length} ${missing.length === 1 ? "blank" : "blanks"} left`}
        </p>
        <div className="flex gap-1.5 max-sm:w-full max-sm:*:flex-1">
          {started && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                onChange({})
                setTried(false)
              }}
            >
              Clear
            </Button>
          )}
          {missing.length ? (
            <Button
              size="sm"
              onClick={() => {
                setTried(true)
                focusEmpty()
              }}
            >
              Copy prompt
            </Button>
          ) : (
            <CopyButton variant="default" size="sm" value={fill(prompt.text, values)} onClick={onUse}>
              Copy prompt
            </CopyButton>
          )}
        </div>
      </TrayFooter>
    </>
  )
}

function BlankField({
  blank,
  value,
  invalid,
  onChange,
  onEnter,
}: {
  blank: Blank
  value: string
  invalid: boolean
  onChange: (value: string) => void
  onEnter: () => void
}) {
  const look = cn(
    "mx-0.5 inline-block field-sizing-content max-w-full rounded-xs border-0 px-1.5 py-0.5 align-baseline text-[0.9375rem] leading-5 font-medium outline-none transition-colors placeholder:font-normal placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
    value ? "bg-brand/10 text-foreground dark:bg-brand/20" : "bg-muted text-muted-foreground hover:bg-foreground/10",
    invalid && "bg-destructive/10 placeholder:text-destructive dark:bg-destructive/20"
  )

  if (blank.choices)
    return (
      <select
        aria-label={blank.name}
        aria-invalid={invalid || undefined}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(look, "h-6 cursor-pointer appearance-none", !value && "font-normal", invalid && "text-destructive")}
      >
        <option value="" className="bg-popover text-popover-foreground">
          {blank.name}
        </option>
        {blank.choices.map((choice) => (
          <option key={choice} value={choice} className="bg-popover text-popover-foreground">
            {choice}
          </option>
        ))}
      </select>
    )

  return (
    <textarea
      rows={1}
      aria-label={blank.name}
      aria-invalid={invalid || undefined}
      placeholder={blank.name}
      value={value}
      onChange={(event) => onChange(event.target.value.replace(/\n+/g, " "))}
      onKeyDown={(event) => {
        if (event.key !== "Enter") return
        // Enter goes on to the next empty blank.
        event.preventDefault()
        onEnter()
      }}
      className={cn(look, "resize-none overflow-hidden align-[-6.5px]")}
    />
  )
}
