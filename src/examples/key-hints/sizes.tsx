import { KeyHint } from "@/components/ui/key-hints"

export default function KeyHintsSizes() {
  return (
    <div className="flex flex-col items-center gap-6">
      <KeyHint size="lg" keys="shift+enter" aria-label="New line">New line</KeyHint>
      <KeyHint keys="shift+enter">New line</KeyHint>
      <KeyHint size="sm" keys="shift+enter">New line</KeyHint>
    </div>
  )
}
