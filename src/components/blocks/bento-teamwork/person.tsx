import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { facePhoto } from "@/lib/sample-photos"

import { people, type PersonId } from "./data"

export function Person({ id, size = "sm", children }: { id: PersonId; size?: "xs" | "sm" | "default"; children?: React.ReactNode }) {
  return (
    <Avatar size={size} title={people[id].name}>
      <AvatarImage src={facePhoto(people[id].name)} alt="" />
      <AvatarFallback>{people[id].initials}</AvatarFallback>
      {children}
    </Avatar>
  )
}
