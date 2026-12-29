"use client"

import { ThumbsUpIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { NumberTicker } from "@/components/ui/number-ticker"
import { cn } from "@/lib/utils"

import type { Letter } from "./data"

export function LetterCard({
  letter: { title, text, name, place, agree, yours },
  agreed,
  onAgree,
}: {
  letter: Letter
  agreed: boolean
  onAgree: () => void
}) {
  return (
    <li className="break-inside-avoid border-b py-5">
      <article>
        {yours ? (
          <p className="mb-1 text-xs font-medium text-brand">
            Yours. The editor reads it before it is printed.
          </p>
        ) : null}
        <h3 className="font-heading text-2xl leading-7 font-semibold tracking-tight text-balance">
          {title}
        </h3>
        <p className="mt-2 font-heading text-[1.0625rem] leading-6.5 text-pretty break-words">
          {text}
        </p>
        <div className="mt-3 flex items-center justify-between gap-4">
          <p className="text-sm">
            <span className="font-medium">{name}</span>
            <span className="text-muted-foreground">, {place}</span>
          </p>
          {yours ? null : (
            <Button
              variant="outline"
              aria-pressed={agreed}
              aria-label={`Agree with ${name}`}
              onClick={onAgree}
            >
              <ThumbsUpIcon
                data-icon="inline-start"
                className={cn(
                  "transition-transform duration-200 motion-reduce:transition-none",
                  agreed && "-rotate-12 fill-brand/20 text-brand"
                )}
              />
              <NumberTicker value={agree + (agreed ? 1 : 0)} duration={0.4} />
            </Button>
          )}
        </div>
      </article>
    </li>
  )
}
