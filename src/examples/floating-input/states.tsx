"use client";

import * as React from "react";
import { FloatingInput } from "@/components/ui/floating-input";
import { AtSignIcon, KeyRoundIcon, LinkIcon } from "lucide-react";

export default function FloatingInputStates() {
  const [name, setName] = React.useState("north pier");
  const [email, setEmail] = React.useState("petra@northpier");
  const wrongName = /[^a-z0-9-]/.test(name);
  const wrongEmail = email !== "" && !/^\S+@\S+\.\S+$/.test(email);

  return (
    <div className="grid w-full max-w-sm gap-4">
      <FloatingInput
        label="Page address"
        icon={<LinkIcon />}
        value={name}
        onChange={(event) => setName(event.target.value)}
        action={<span className="pr-1 text-sm">.sails.page</span>}
        hint="This address is free."
        error={wrongName && "Use small letters, numbers and dashes. No spaces."}
      />
      <FloatingInput
        label="Work email"
        icon={<AtSignIcon />}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        error={wrongEmail && "The part after @ needs a dot, such as northpier.com."}
      />
      <FloatingInput label="Invite code" icon={<KeyRoundIcon />} hint="Your captain sent it by letter." />
      <FloatingInput label="Berth" defaultValue="C14, set by the harbour" disabled />
    </div>
  );
}
