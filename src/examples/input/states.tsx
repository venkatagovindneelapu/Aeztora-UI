import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function InputStates() {
  return (
    <FieldGroup className="max-w-sm">
      <Field data-invalid>
        <FieldLabel htmlFor="domain">Domain</FieldLabel>
        <Input id="domain" defaultValue="harbor studio" aria-invalid />
        <FieldError>A domain can&apos;t contain spaces.</FieldError>
      </Field>
      <Field>
        <FieldLabel htmlFor="account-id">Account ID (read only)</FieldLabel>
        <Input id="account-id" readOnly defaultValue="acct_7Q2mD4x" className="font-mono" />
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="region">Region</FieldLabel>
        <Input id="region" disabled defaultValue="Frankfurt" />
      </Field>
    </FieldGroup>
  );
}
