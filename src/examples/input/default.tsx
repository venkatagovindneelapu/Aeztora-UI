import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function InputDemo() {
  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="work-email">Work email</FieldLabel>
      <Input id="work-email" type="email" autoComplete="email" placeholder="maya@harbor.studio" />
      <FieldDescription>We only use it to sign you in.</FieldDescription>
    </Field>
  );
}
