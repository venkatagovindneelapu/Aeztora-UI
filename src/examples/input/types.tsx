import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function InputTypes() {
  return (
    <FieldGroup className="max-w-sm">
      <Field>
        <FieldLabel htmlFor="site">Website</FieldLabel>
        <Input id="site" type="url" placeholder="https://harbor.studio" />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field>
          <FieldLabel htmlFor="start-date">Start date</FieldLabel>
          <Input id="start-date" type="date" defaultValue="2027-03-01" />
        </Field>
        <Field>
          <FieldLabel htmlFor="start-time">Time</FieldLabel>
          <Input id="start-time" type="time" defaultValue="09:30" />
        </Field>
      </div>
      <Field>
        <FieldLabel htmlFor="contract">Signed contract</FieldLabel>
        <Input id="contract" type="file" accept=".pdf" />
      </Field>
    </FieldGroup>
  );
}
