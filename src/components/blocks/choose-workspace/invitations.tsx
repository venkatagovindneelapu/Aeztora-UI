"use client"

import { Button } from "@/components/ui/button"
import {
  TrayDescription,
  TrayHeader,
  TraySheet,
  TrayTitle,
} from "@/components/ui/tray"

import { people, type Invitation } from "./data"
import { WorkspaceLabel } from "./workspace-row"

export function Invitations({
  invitations,
  disabled,
  onAnswer,
}: {
  invitations: Invitation[]
  disabled: boolean
  onAnswer: (invitation: Invitation, joined: boolean) => void
}) {
  if (!invitations.length) return null

  return (
    <section aria-label="Invitations">
      <TrayHeader>
        <TrayTitle>Invitations</TrayTitle>
        <TrayDescription>{invitations.length}</TrayDescription>
      </TrayHeader>
      <TraySheet className="p-1">
        <ul>
          {invitations.map((invitation) => (
            <li
              key={invitation.id}
              className="flex flex-wrap items-center gap-x-3 gap-y-2 p-2"
            >
              <div className="flex min-w-48 flex-1 items-center gap-3">
                <WorkspaceLabel
                  name={invitation.name}
                  note={`From ${invitation.from}, ${people(invitation.people)}`}
                />
              </div>
              <div className="flex gap-1 max-sm:pl-11">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={disabled}
                  aria-label={`Join ${invitation.name}`}
                  onClick={() => onAnswer(invitation, true)}
                >
                  Join
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={disabled}
                  aria-label={`Decline ${invitation.name}`}
                  className="text-muted-foreground"
                  onClick={() => onAnswer(invitation, false)}
                >
                  Decline
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </TraySheet>
    </section>
  )
}
