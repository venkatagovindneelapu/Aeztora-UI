"use client";

import * as React from "react";
import { FolderIcon, GitBranchIcon } from "lucide-react";
import { Kbd } from "@/components/ui/kbd";
import { PromptInput, PromptInputAttach, PromptInputFiles, PromptInputSubmit, PromptInputTextarea, PromptInputToolbar } from "@/components/ui/prompt-input";
import { Tray, TrayFooter } from "@/components/ui/tray";

export default function PromptInputTray() {
  const [text, setText] = React.useState("");

  return (
    <Tray className="w-full max-w-xl rounded-2xl">
      <PromptInput value={text} onValueChange={setText}>
        <PromptInputFiles />
        <PromptInputTextarea placeholder="Describe a change to the code" />
        <PromptInputToolbar>
          <PromptInputAttach />
          <PromptInputSubmit />
        </PromptInputToolbar>
      </PromptInput>
      <TrayFooter className="gap-3 px-3.5">
        <span className="flex min-w-0 items-center gap-1.5">
          <FolderIcon aria-hidden="true" className="size-3.5 shrink-0" />
          <span className="truncate">storefront</span>
        </span>
        <span className="flex min-w-0 items-center gap-1.5">
          <GitBranchIcon aria-hidden="true" className="size-3.5 shrink-0" />
          <span className="truncate">fix/cart-total</span>
        </span>
        <span className="ml-auto hidden items-center gap-1.5 sm:flex">
          <Kbd className="bg-background">Shift</Kbd>
          <Kbd className="bg-background">Enter</Kbd>
          for a new line
        </span>
      </TrayFooter>
    </Tray>
  );
}
