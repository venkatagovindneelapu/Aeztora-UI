import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";
import { Tray, TrayHeader, TraySheet, TrayTitle } from "@/components/ui/tray";

const settings = [
  { id: "comments", label: "Comments", detail: "Someone replies to you or your work.", on: true },
  { id: "deploys", label: "Deploys", detail: "A deploy finishes or fails.", on: true },
  { id: "tips", label: "Product tips", detail: "Now and then, never more than monthly.", on: false },
];

export default function FieldSettings() {
  return (
    <Tray className="w-full max-w-md">
      <TrayHeader>
        <TrayTitle>Notify me about</TrayTitle>
      </TrayHeader>
      <TraySheet className="divide-y p-0">
        {settings.map((setting) => (
          <Field key={setting.id} orientation="horizontal" className="px-4 py-3">
            <FieldContent>
              <FieldLabel htmlFor={`notify-${setting.id}`}>{setting.label}</FieldLabel>
              <FieldDescription>{setting.detail}</FieldDescription>
            </FieldContent>
            <Switch id={`notify-${setting.id}`} defaultChecked={setting.on} />
          </Field>
        ))}
      </TraySheet>
    </Tray>
  );
}
