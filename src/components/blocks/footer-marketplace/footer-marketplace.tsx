"use client"

import * as React from "react"
import { ArrowUpIcon, MailIcon, PhoneIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

import { columns } from "./data"
import { DepartmentIndex } from "./department-index"

const link =
  "flex h-8 w-fit items-center rounded-sm text-sm text-muted-foreground outline-none transition-colors hover:text-foreground hover:underline hover:underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring/50"

function toTop() {
  window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })
}

export function FooterMarketplace() {
  const language = React.useId()
  const currency = React.useId()

  return (
    <footer className="mt-6 border-t bg-background text-foreground">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-8 lg:py-10">
          <DepartmentIndex />
        </div>

        <div className="grid gap-x-8 gap-y-8 border-t py-8 sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_20rem] lg:py-10">
          <div className="grid grid-cols-2 gap-8 sm:contents">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h3 className="text-sm font-medium">{column.title}</h3>
                <ul className="mt-2">
                  {column.links.map((item) => (
                    <li key={item.name}>
                      <a href={item.href} className={link}>
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
          <div className="rounded-xl border bg-card p-5 sm:col-span-3 lg:col-span-1">
            <p className="flex items-center gap-2 text-sm">
              <span aria-hidden className="size-2 rounded-full bg-success" />
              Someone is there until 23:00
            </p>
            <a href="tel:01134960182" className="mt-3 flex w-fit items-center gap-2.5 rounded-sm font-heading text-2xl font-semibold tracking-tight tabular-nums outline-none hover:underline hover:underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring/50">
              <PhoneIcon className="size-5 text-brand" aria-hidden />
              0113 496 0182
            </a>
            <a href="mailto:help@overhall.example" className="mt-2 flex h-8 w-fit items-center gap-2.5 rounded-sm text-sm outline-none hover:underline hover:underline-offset-4 focus-visible:ring-3 focus-visible:ring-ring/50">
              <MailIcon className="size-5 p-0.5 text-muted-foreground" aria-hidden />
              help@overhall.example
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-t py-6 text-sm">
          <p className="text-muted-foreground">© 2026 Overhall Ltd, Leeds. Prices include VAT.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Field orientation="horizontal" className="w-auto">
              <FieldLabel htmlFor={language} className="font-normal text-muted-foreground">
                Language
              </FieldLabel>
              <NativeSelect id={language} defaultValue="en">
                <NativeSelectOption value="en">English</NativeSelectOption>
                <NativeSelectOption value="cy">Cymraeg</NativeSelectOption>
                <NativeSelectOption value="pl">Polski</NativeSelectOption>
                <NativeSelectOption value="fr">Français</NativeSelectOption>
              </NativeSelect>
            </Field>
            <Field orientation="horizontal" className="w-auto">
              <FieldLabel htmlFor={currency} className="font-normal text-muted-foreground">
                Currency
              </FieldLabel>
              <NativeSelect id={currency} defaultValue="gbp">
                <NativeSelectOption value="gbp">£ Pound</NativeSelectOption>
                <NativeSelectOption value="eur">€ Euro</NativeSelectOption>
                <NativeSelectOption value="sek">kr Krona</NativeSelectOption>
              </NativeSelect>
            </Field>
            <Button variant="outline" onClick={toTop}>
              <ArrowUpIcon />
              Back to the top
            </Button>
          </div>
        </div>
      </div>
    </footer>
  )
}
