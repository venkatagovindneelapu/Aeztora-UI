import { Field, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export default function TextareaDemo() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="feedback">What could we do better?</FieldLabel>
      <Textarea id="feedback" placeholder="Tell us what got in your way" />
    </Field>
  );
}
