"use client"

import * as React from "react"
import { BellIcon, BellRingIcon, CircleStopIcon, GaugeIcon, WifiOffIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { StreamText } from "@/components/ui/stream-text"

import { Asked, CaseFrame, Trouble } from "./case-frame"

/** The free messages are used up. A smaller model can go on, or a reminder is set. */
export function LimitCase() {
  const [small, setSmall] = React.useState(false)
  const [remind, setRemind] = React.useState(false)
  return (
    <CaseFrame code="429" title="The limit is reached" solved={small} onReset={() => setSmall(false)}>
      <Asked>Can you make the toast shorter?</Asked>
      {small ? (
        <>
          <StreamText fromStart text="To Ida and Pawel: may the roof hold, may the bread rise, and may one of you always know where the keys are." />
          <p className="mt-auto text-xs text-muted-foreground">Written by the small model. The large one is back at 18:00.</p>
        </>
      ) : (
        <Trouble
          icon={GaugeIcon}
          actions={
            <>
              <Button size="sm" onClick={() => setSmall(true)}>
                Go on with the small model
              </Button>
              <Button size="sm" variant="ghost" aria-pressed={remind} onClick={() => setRemind(!remind)}>
                {remind ? <BellRingIcon data-icon="inline-start" /> : <BellIcon data-icon="inline-start" />}
                {remind ? "We tell you at 18:00" : "Tell me at 18:00"}
              </Button>
            </>
          }
        >
          <p className="font-medium">40 of 40 messages used</p>
          <p className="text-muted-foreground">You get 40 new ones at 18:00.</p>
          <span aria-hidden className="mt-3 flex gap-0.5">
            {Array.from({ length: 40 }, (_, i) => (
              <span key={i} className="h-2 flex-1 bg-warning" />
            ))}
          </span>
        </Trouble>
      )}
    </CaseFrame>
  )
}

/** The message could not be sent. It stays where it is and goes out on the second try. */
export function OfflineCase() {
  const [step, setStep] = React.useState<"lost" | "trying" | "back">("lost")
  return (
    <CaseFrame code="503" title="No connection" solved={step === "back"} onReset={() => setStep("lost")}>
      <Asked dim={step !== "back"}>Which of these mushrooms may I eat? I have three photos.</Asked>
      <p className="ml-auto text-xs text-muted-foreground">{step === "back" ? "Sent" : "Not sent yet, but safe here"}</p>
      {step === "back" ? (
        <StreamText fromStart text="None of them on my word alone. The second one looks like a false chanterelle. Take all three to a mushroom adviser before you cook." />
      ) : (
        <Trouble
          icon={WifiOffIcon}
          actions={
            <Button
              size="sm"
              disabled={step === "trying"}
              onClick={() => {
                setStep("trying")
                setTimeout(() => setStep("back"), 1100)
              }}
            >
              {step === "trying" ? <Spinner data-icon="inline-start" /> : null}
              {step === "trying" ? "Trying" : "Try again"}
            </Button>
          }
        >
          <p className="font-medium">We cannot reach the assistant</p>
          <p className="text-muted-foreground">Your message goes out as soon as you are online.</p>
        </Trouble>
      )}
    </CaseFrame>
  )
}

const firstHalf = "Three things to check before you buy the boat. One: tap the hull with a coin. A dull sound means water in the layers. Two: ask for the engine hours and look"
const secondHalf = " at the oil filler cap. White foam means water in the oil. Three: sit in it in the rain. You will find every leak in ten minutes."

/** The answer broke off. It goes on from the same word. */
export function HalfCase() {
  const [more, setMore] = React.useState(false)
  return (
    <CaseFrame code="206" title="It stopped halfway" solved={more} onReset={() => setMore(false)}>
      <StreamText key={String(more)} text={firstHalf + (more ? secondHalf : "")} caret={more} />
      {more ? null : (
        <Trouble
          icon={CircleStopIcon}
          actions={
            <Button size="sm" onClick={() => setMore(true)}>
              Go on from “look”
            </Button>
          }
        >
          <p className="font-medium">The answer broke off</p>
          <p className="text-muted-foreground">What is there stays. It goes on from the same word.</p>
        </Trouble>
      )}
    </CaseFrame>
  )
}
