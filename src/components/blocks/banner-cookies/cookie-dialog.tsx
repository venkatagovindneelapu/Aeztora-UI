"use client"

import * as React from "react"
import { ChevronDownIcon, LockIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Dialog, DialogBody, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Switch } from "@/components/ui/switch"

import { categories, inWords, onlyNeeded, type Choice } from "./cookies"

interface CookieDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** What is allowed now. The dialog starts from it. */
  choice: Choice
  onSave: (choice: Choice) => void
}

export function CookieDialog({ open, onOpenChange, choice, onSave }: CookieDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="lg">
        <Choices choice={choice} onSave={onSave} />
      </DialogContent>
    </Dialog>
  )
}

/** Lives only while the dialog is open, so a choice that was not saved is forgotten. */
function Choices({ choice, onSave }: { choice: Choice; onSave: (choice: Choice) => void }) {
  const id = React.useId()
  const [draft, setDraft] = React.useState(choice)

  return (
    <>
      <DialogHeader>
        <DialogTitle>Choose your cookies</DialogTitle>
        <DialogDescription>Open a kind to see every cookie in it, by name.</DialogDescription>
      </DialogHeader>
      <DialogBody className="p-0">
        <ul className="divide-y">
          {categories.map((category) => (
            <li key={category.id}>
              <Collapsible>
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-6 px-4 pt-3.5 pb-3">
                  <div className="min-w-0">
                    <p id={`${id}-${category.id}`} className="font-medium">
                      {category.name}
                    </p>
                    <p className="text-pretty text-muted-foreground">{category.about}</p>
                    <CollapsibleTrigger className="group -ml-1 mt-1.5 inline-flex items-center gap-1 rounded-md px-1 py-0.5 text-xs font-medium text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
                      {category.cookies.length === 1 ? "1 cookie" : `${category.cookies.length} cookies`}
                      <ChevronDownIcon className="size-3.5 transition-transform duration-200 group-aria-expanded:rotate-180 motion-reduce:transition-none" />
                    </CollapsibleTrigger>
                  </div>
                  {category.id === "needed" ? (
                    <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <LockIcon aria-hidden className="size-3.5" />
                      Always on
                    </span>
                  ) : (
                    <Switch
                      size="lg"
                      aria-labelledby={`${id}-${category.id}`}
                      checked={draft[category.id]}
                      onCheckedChange={(on) => setDraft({ ...draft, [category.id]: on })}
                    />
                  )}
                </div>
                <CollapsibleContent>
                  <dl className="mx-4 mb-4 divide-y rounded-lg bg-muted/60 ring-1 ring-foreground/5">
                    {category.cookies.map((cookie) => (
                      <div key={cookie.name} className="grid gap-x-4 px-3 py-2 sm:grid-cols-[7.5rem_minmax(0,1fr)_auto]">
                        <dt className="font-mono text-xs leading-5">{cookie.name}</dt>
                        <dd className="text-[0.8rem] leading-5">{cookie.does}</dd>
                        <dd className="text-[0.8rem] leading-5 text-muted-foreground">{cookie.lasts}</dd>
                      </div>
                    ))}
                  </dl>
                </CollapsibleContent>
              </Collapsible>
            </li>
          ))}
        </ul>
      </DialogBody>
      <DialogFooter className="sm:items-center">
        <p className="text-xs text-muted-foreground sm:mr-auto" aria-live="polite">
          {inWords(draft)}
        </p>
        <Button variant="outline" onClick={() => onSave(onlyNeeded)}>
          Only the needed ones
        </Button>
        <Button onClick={() => onSave(draft)}>Save my choice</Button>
      </DialogFooter>
    </>
  )
}
