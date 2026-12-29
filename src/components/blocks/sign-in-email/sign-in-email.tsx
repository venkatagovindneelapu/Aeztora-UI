"use client"

import * as React from "react"

import { EmailStep } from "./email-step"
import { Logo, Row } from "./row"
import { SentStep } from "./sent-step"

const link =
  "rounded-sm underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"

export function SignInEmail() {
  const [email, setEmail] = React.useState("")
  const [step, setStep] = React.useState<"email" | "sent">("email")

  return (
    <div className="flex min-h-svh w-full flex-col bg-background text-foreground">
      <Row className="flex h-16 items-center justify-between">
        <span className="flex items-center gap-2.5 font-medium">
          <Logo />
          Longhand
        </span>
        <p className="text-sm text-muted-foreground">
          New here?{" "}
          <a href="#" className={`${link} font-medium text-foreground`}>
            Create an account
          </a>
        </p>
      </Row>

      {step === "email" ? (
        <EmailStep
          startWith={email}
          onSent={(sentTo) => {
            setEmail(sentTo)
            setStep("sent")
          }}
        />
      ) : (
        <SentStep email={email} onChangeEmail={() => setStep("email")} />
      )}

      <Row className="flex h-12 items-center gap-5 text-xs text-muted-foreground">
        <a href="#" className={link}>
          Terms
        </a>
        <a href="#" className={link}>
          Privacy
        </a>
        <a href="#" className={`${link} ml-auto`}>
          Trouble signing in?
        </a>
      </Row>
    </div>
  )
}
