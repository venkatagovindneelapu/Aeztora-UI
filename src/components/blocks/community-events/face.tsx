import type * as React from "react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { facePhoto } from "@/lib/sample-photos"

/** A person's portrait, or their initials when there is none. */
export function Face({ name, ...props }: { name: string } & React.ComponentProps<typeof Avatar>) {
  return (
    <Avatar {...props}>
      <AvatarImage src={facePhoto(name)} alt="" />
      <AvatarFallback>
        {name
          .split(" ")
          .map((part) => part[0])
          .join("")}
      </AvatarFallback>
    </Avatar>
  )
}
