import {
  PromptInput,
  PromptInputAttach,
  PromptInputFiles,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
  type PromptInputFile,
} from "@/components/ui/prompt-input";

const files: PromptInputFile[] = [
  { id: "1", name: "q3-regions.csv", size: 184_000 },
  { id: "2", name: "store-map.png", size: 2_400_000, type: "image/png" },
  { id: "3", name: "board-notes.pdf", state: "uploading" },
];

export default function PromptInputFilesDemo() {
  return (
    <PromptInput className="max-w-xl" defaultFiles={files} defaultValue="Match each store to its region and flag the ones that lost money.">
      <PromptInputFiles />
      <PromptInputTextarea />
      <PromptInputToolbar>
        <PromptInputAttach />
        <PromptInputSubmit />
      </PromptInputToolbar>
    </PromptInput>
  );
}
