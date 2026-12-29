"use client"

import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { audiences, type Audience } from "./data"

/** A way to reach someone, next to who may see it. */
export function ContactField({
  id,
  label,
  audience,
  onAudienceChange,
  error,
  ...input
}: Omit<React.ComponentProps<typeof Input>, "id"> & {
  id: string
  label: string
  audience: Audience
  onAudienceChange: (audience: Audience) => void
  error?: string
}) {
  return (
    <Field data-invalid={Boolean(error)}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <div className="flex gap-2">
        <Input
          id={id}
          className="flex-1"
          aria-invalid={Boolean(error)}
          aria-describedby={`${id}-error`}
          {...input}
        />
        <Select
          value={audience}
          onValueChange={(value) => value && onAudienceChange(value as Audience)}
        >
          <SelectTrigger
            className="w-36"
            aria-label={`Who can see your ${label.toLowerCase()}`}
          >
            <SelectValue>
              {(value: Audience) => {
                const option = audiences.find((item) => item.value === value)
                if (!option) return null
                return (
                  <>
                    <option.icon className="text-muted-foreground" />
                    {option.label}
                  </>
                )
              }}
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {audiences.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  <option.icon className="text-muted-foreground" />
                  {option.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </Field>
  )
}
