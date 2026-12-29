import { KbdShortcut } from "@/components/ui/kbd";
import { Tray, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

const shortcuts = [
  { action: "Open the command menu", keys: "mod+k" },
  { action: "Duplicate the selection", keys: "mod+shift+d" },
  { action: "Move the selection up", keys: "alt+up" },
  { action: "Send the message", keys: "mod+enter" },
];

export default function KbdShortcutDemo() {
  return (
    <Tray className="w-full max-w-sm">
      <TrayHeader>
        <TrayTitle>Shortcuts</TrayTitle>
      </TrayHeader>
      <TraySheet className="p-0">
        <dl className="divide-y">
          {shortcuts.map((shortcut) => (
            <div key={shortcut.keys} className="flex h-10 items-center justify-between gap-4 px-3">
              <dt className="truncate">{shortcut.action}</dt>
              <dd>
                <KbdShortcut keys={shortcut.keys} />
              </dd>
            </div>
          ))}
        </dl>
      </TraySheet>
    </Tray>
  );
}
