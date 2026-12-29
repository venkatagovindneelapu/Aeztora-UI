import { PromptInput, PromptInputAttach, PromptInputSubmit, PromptInputTextarea } from "@/components/ui/prompt-input";

export default function PromptInputInline() {
  return (
    <PromptInput className="max-w-sm flex-row items-end p-1.5">
      <PromptInputAttach />
      <PromptInputTextarea placeholder="Reply to Priya" className="min-h-7 px-1.5 py-0.5" />
      <PromptInputSubmit />
    </PromptInput>
  );
}
