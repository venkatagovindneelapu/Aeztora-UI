import { BugIcon, EraserIcon, FileTextIcon, GitBranchIcon, ListChecksIcon } from "lucide-react";
import {
  PromptInput,
  PromptInputCommands,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
  type PromptInputCommand,
} from "@/components/ui/prompt-input";

const commands: PromptInputCommand[] = [
  { name: "plan", description: "Think it through first", icon: <ListChecksIcon /> },
  { name: "review", description: "Check the current branch", icon: <GitBranchIcon /> },
  { name: "fix", description: "Find and fix a failing test", icon: <BugIcon /> },
  { name: "clear", description: "Start with an empty chat", icon: <EraserIcon />, insert: "" },
];

const files: PromptInputCommand[] = [
  { name: "checkout.tsx", description: "src/pages", icon: <FileTextIcon /> },
  { name: "cart-total.ts", description: "src/lib", icon: <FileTextIcon /> },
  { name: "cart-total.test.ts", description: "src/lib", icon: <FileTextIcon /> },
];

export default function PromptInputCommandsDemo() {
  return (
    <PromptInput className="max-w-xl">
      <PromptInputCommands commands={commands} />
      <PromptInputCommands commands={files} trigger="@" title="Files" />
      <PromptInputTextarea placeholder="Type / for commands or @ for a file" />
      <PromptInputToolbar>
        <PromptInputSubmit />
      </PromptInputToolbar>
    </PromptInput>
  );
}
