"use client"

import * as React from "react"
import { LinkIcon, PlusIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLegend, FieldSet } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"

import { maxLinks, type Errors } from "./data"

export function LinksField({
  links,
  errors,
  onChange,
}: {
  links: string[]
  errors: Errors
  onChange: (links: string[]) => void
}) {
  const addRef = React.useRef<HTMLButtonElement>(null)

  return (
    <FieldSet className="gap-2">
      <FieldLegend variant="label" className="mb-2 leading-snug">
        Links
      </FieldLegend>
      {links.map((link, i) => {
        const id = `profile-link-${i}`
        return (
          <Field key={i} data-invalid={Boolean(errors[id])}>
            <InputGroup>
              <InputGroupAddon>
                <LinkIcon aria-hidden />
              </InputGroupAddon>
              <InputGroupInput
                id={id}
                type="url"
                inputMode="url"
                autoFocus={!link}
                placeholder="example.com/work"
                aria-label={`Link ${i + 1}`}
                aria-invalid={Boolean(errors[id])}
                aria-describedby={`${id}-error`}
                value={link}
                onChange={(event) =>
                  onChange(links.map((old, j) => (j === i ? event.target.value : old)))
                }
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  size="icon-xs"
                  aria-label={`Remove link ${i + 1}`}
                  onClick={() => {
                    onChange(links.filter((_, j) => j !== i))
                    addRef.current?.focus()
                  }}
                >
                  <XIcon />
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
            <FieldError id={`${id}-error`}>{errors[id]}</FieldError>
          </Field>
        )
      })}
      <div className="flex items-center gap-3">
        <Button
          ref={addRef}
          type="button"
          variant="outline"
          size="sm"
          disabled={links.length >= maxLinks}
          focusableWhenDisabled
          onClick={() => onChange([...links, ""])}
        >
          <PlusIcon data-icon="inline-start" />
          Add link
        </Button>
        <span className="text-[0.8rem] text-muted-foreground">
          {links.length} of {maxLinks}
        </span>
      </div>
    </FieldSet>
  )
}
