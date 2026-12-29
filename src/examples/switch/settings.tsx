import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";
import { Tray, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

const settings = [
  { id: "digest", title: "Weekly digest", text: "A summary every Monday at 09:00.", on: true },
  { id: "mentions", title: "Mentions", text: "When someone writes your name in a comment.", on: true },
  { id: "news", title: "Product news", text: "New features, about once a month.", on: false },
  { id: "security", title: "Security alerts", text: "Always on. We only write when it matters.", on: true, locked: true },
];

export default function SwitchSettings() {
  return (
    <Tray className="w-full max-w-md">
      <TrayHeader>
        <TrayTitle>Email</TrayTitle>
      </TrayHeader>
      <TraySheet className="divide-y p-0">
        {settings.map((setting) => (
          <Field key={setting.id} orientation="horizontal" className="gap-4 px-3 py-2.5">
            <FieldContent>
              <FieldLabel htmlFor={setting.id}>{setting.title}</FieldLabel>
              <FieldDescription id={`${setting.id}-text`}>{setting.text}</FieldDescription>
            </FieldContent>
            <Switch
              id={setting.id}
              defaultChecked={setting.on}
              disabled={setting.locked}
              aria-describedby={`${setting.id}-text`}
            />
          </Field>
        ))}
      </TraySheet>
    </Tray>
  );
}
