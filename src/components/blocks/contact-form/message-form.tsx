"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"

import {
  empty,
  fieldOrder,
  MESSAGE_LIMIT,
  messageHint,
  topics,
  validate,
  type Errors,
  type Topic,
  type Values,
} from "./form"

export function MessageForm({ onSent }: { onSent: (values: Values) => void }) {
  const [values, setValues] = React.useState(empty)
  const [errors, setErrors] = React.useState<Errors>({})
  const form = React.useRef<HTMLFormElement>(null)

  const change = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((now) => ({ ...now, [key]: value }))
    setErrors((now) => ({ ...now, [key]: undefined }))
  }

  /** The same props for every field: value, change, and its error tied to it for screen readers. */
  const bind = (key: Exclude<keyof Values, "topic">) => ({
    id: `contact-${key}`,
    name: key,
    value: values[key],
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `contact-${key}-error` : undefined,
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => change(key, event.target.value),
  })

  const problem = (key: keyof Values) => (
    <FieldError id={`contact-${key}-error`}>{errors[key]}</FieldError>
  )

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    const first = fieldOrder.find((key) => found[key])
    if (first)
      form.current?.querySelector<HTMLElement>(`#contact-${first}`)?.focus()
    else onSent(values)
  }

  return (
    <form ref={form} noValidate onSubmit={submit}>
      <FieldGroup>
        <FieldSet>
          <FieldLegend variant="label">What is it about?</FieldLegend>
          <RadioGroup
            value={values.topic}
            onValueChange={(value) => change("topic", value as Topic)}
            aria-label="What is it about?"
            className="grid-cols-2 gap-3"
          >
            {topics.map((topic) => (
              <FieldLabel key={topic.id} htmlFor={`contact-topic-${topic.id}`}>
                <Field orientation="horizontal">
                  <RadioGroupItem
                    value={topic.id}
                    id={`contact-topic-${topic.id}`}
                  />
                  <FieldTitle className="font-normal">{topic.label}</FieldTitle>
                </Field>
              </FieldLabel>
            ))}
          </RadioGroup>
        </FieldSet>

        <div className="grid items-start gap-5 @md/field-group:grid-cols-2 @md/field-group:gap-3">
          <Field data-invalid={errors.name ? true : undefined}>
            <FieldLabel htmlFor="contact-name">Your name</FieldLabel>
            <Input {...bind("name")} autoComplete="name" />
            {problem("name")}
          </Field>
          <Field data-invalid={errors.email ? true : undefined}>
            <FieldLabel htmlFor="contact-email">Email</FieldLabel>
            <Input {...bind("email")} type="email" autoComplete="email" />
            {problem("email")}
          </Field>
        </div>

        {values.topic === "order" ? (
          <Field data-invalid={errors.order ? true : undefined}>
            <FieldLabel htmlFor="contact-order">Order number</FieldLabel>
            <InputGroup className="max-w-40">
              <InputGroupInput
                {...bind("order")}
                inputMode="numeric"
                maxLength={5}
                placeholder="20418"
                className="pl-1! tabular-nums"
              />
              <InputGroupAddon>
                <InputGroupText>TW-</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
            {problem("order")}
          </Field>
        ) : null}

        {values.topic === "project" ? (
          <Field data-invalid={errors.area ? true : undefined}>
            <FieldLabel htmlFor="contact-area" optional>
              Area to tile
            </FieldLabel>
            <InputGroup className="max-w-40">
              <InputGroupInput {...bind("area")} inputMode="decimal" />
              <InputGroupAddon align="inline-end">
                <InputGroupText>sq m</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
            {problem("area")}
          </Field>
        ) : null}

        <Field data-invalid={errors.message ? true : undefined}>
          <FieldLabel htmlFor="contact-message">Message</FieldLabel>
          <Textarea
            {...bind("message")}
            rows={5}
            maxRows={12}
            maxLength={MESSAGE_LIMIT}
            showCount
            placeholder={messageHint[values.topic]}
          />
          {problem("message")}
        </Field>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <p className="text-sm text-muted-foreground">
            {topics.find((topic) => topic.id === values.topic)?.reply}
          </p>
          <Button type="submit" size="lg" className="px-4 max-sm:w-full">
            Send message
          </Button>
        </div>
      </FieldGroup>
    </form>
  )
}
