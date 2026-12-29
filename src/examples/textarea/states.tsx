import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export default function TextareaStates() {
  return (
    <FieldGroup className="max-w-sm">
      <Field data-invalid>
        <FieldLabel htmlFor="reason">Reason for the refund</FieldLabel>
        <Textarea id="reason" aria-invalid defaultValue="Broken" />
        <FieldError>Add a little more, so we can fix the cause.</FieldError>
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="closed">Reply</FieldLabel>
        <Textarea id="closed" disabled placeholder="This conversation is closed" />
      </Field>
    </FieldGroup>
  );
}
