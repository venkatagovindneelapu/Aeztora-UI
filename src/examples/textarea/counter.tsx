import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export default function TextareaCounter() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="bio">Bio</FieldLabel>
      <Textarea
        id="bio"
        showCount
        maxLength={160}
        defaultValue="Designs calm software for small teams. Sails on weekends."
      />
      <FieldDescription>Shown on your public profile.</FieldDescription>
    </Field>
  );
}
