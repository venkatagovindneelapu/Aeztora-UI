import { Kbd, KbdGroup } from "@/components/ui/kbd";

export default function KbdDemo() {
  return (
    <p className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
      Press
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
      to search, or
      <Kbd>?</Kbd>
      to see every shortcut.
    </p>
  );
}
