"use client";

import * as React from "react";
import { AtSignIcon, PaperclipIcon } from "lucide-react";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupTextarea } from "@/components/ui/input-group";

export default function InputGroupComment() {
  const [text, setText] = React.useState("");

  return (
    <InputGroup className="max-w-md">
      <InputGroupTextarea
        aria-label="Comment"
        placeholder="Write a comment"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <InputGroupAddon align="block-end">
        <InputGroupButton size="icon-xs" aria-label="Attach a file" className="-ml-1">
          <PaperclipIcon />
        </InputGroupButton>
        <InputGroupButton size="icon-xs" aria-label="Mention someone" className="-ml-1">
          <AtSignIcon />
        </InputGroupButton>
        <InputGroupButton variant="default" className="ml-auto px-2" disabled={!text.trim()} onClick={() => setText("")}>
          Comment
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
