import { Avatar, AvatarFallback } from "@/components/ui/avatar"

import { initialsOf } from "./data"

/** The mark, the name and one quiet line. Shared by the list and the invitations. */
export function WorkspaceLabel({ name, note }: { name: string; note: string }) {
  return (
    <>
      <Avatar shape="square">
        <AvatarFallback>{initialsOf(name)}</AvatarFallback>
      </Avatar>
      <span className="grid min-w-0 flex-1 text-left leading-5">
        <span className="truncate font-medium">{name}</span>
        <span className="truncate text-muted-foreground">{note}</span>
      </span>
    </>
  )
}
