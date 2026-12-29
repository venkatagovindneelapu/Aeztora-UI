"use client"

import * as React from "react"
import { CheckIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tray, TrayFooter, TraySheet } from "@/components/ui/tray"

import type { Values } from "./form"
import { MessageForm } from "./message-form"
import { OtherWays } from "./other-ways"

export function ContactForm() {
  const [sent, setSent] = React.useState<Values>()

  return (
    <section
      aria-labelledby="contact-title"
      className="w-full bg-background text-foreground"
    >
      <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1fr_1.15fr] lg:grid-rows-[auto_1fr] lg:gap-y-8 lg:px-8">
        <div>
          <h2
            id="contact-title"
            className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
          >
            Talk to the people who make the tiles
          </h2>
          <p className="mt-3 max-w-md text-base text-pretty text-muted-foreground">
            There are six of us. Whoever reads your message has clay on their
            hands and will answer within a working day.
          </p>
        </div>

        <Tray className="self-start lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <TraySheet className="p-5 sm:p-6">
            {sent ? (
              <div
                role="status"
                className="flex min-h-96 flex-col items-center justify-center py-10 text-center"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-success/10 text-success">
                  <CheckIcon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">
                  Thank you, {sent.name.trim().split(/\s+/)[0]}
                </h3>
                <p className="mt-1 max-w-xs text-pretty break-words text-muted-foreground">
                  Your message is with us. The answer goes to{" "}
                  <span className="text-foreground">{sent.email.trim()}</span>{" "}
                  by the end of the next working day.
                </p>
                <Button
                  variant="outline"
                  className="mt-6"
                  onClick={() => setSent(undefined)}
                >
                  Write another message
                </Button>
              </div>
            ) : (
              <MessageForm onSent={setSent} />
            )}
          </TraySheet>
          <TrayFooter className="px-5 text-[0.8rem] sm:px-6">
            We use your details to answer you, and for nothing else.
          </TrayFooter>
        </Tray>

        <OtherWays />
      </div>
    </section>
  )
}
