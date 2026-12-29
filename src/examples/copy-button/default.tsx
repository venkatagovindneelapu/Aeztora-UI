import { CopyButton } from "@/components/ui/copy-button";

const command = "npx aeztora add copy-button";

export default function CopyButtonDemo() {
  return (
    <div className="flex w-full max-w-md items-center gap-2 rounded-lg border bg-card py-1 pr-1 pl-3 shadow-control">
      <code className="min-w-0 flex-1 truncate font-mono text-[0.8rem]">{command}</code>
      <CopyButton value={command} size="icon-sm" aria-label="Copy command" className="text-muted-foreground" />
    </div>
  );
}
