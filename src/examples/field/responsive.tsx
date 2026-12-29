import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function FieldResponsive() {
  return (
    <FieldGroup className="max-w-xl">
      <Field orientation="responsive">
        <FieldContent>
          <FieldLabel htmlFor="display-name">Display name</FieldLabel>
          <FieldDescription>Shown next to your comments.</FieldDescription>
        </FieldContent>
        <Input id="display-name" defaultValue="Maya Lindqvist" className="@md/field-group:max-w-60" />
      </Field>
      <Field orientation="responsive">
        <FieldContent>
          <FieldLabel htmlFor="handle">Handle</FieldLabel>
          <FieldDescription>People can mention you with this.</FieldDescription>
        </FieldContent>
        <Input id="handle" defaultValue="maya" className="@md/field-group:max-w-60" />
      </Field>
    </FieldGroup>
  );
}
