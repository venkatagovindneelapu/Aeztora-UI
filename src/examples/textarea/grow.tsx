import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export default function TextareaGrow() {
  return (
    <div className="grid w-full max-w-xl items-start gap-5 sm:grid-cols-2">
      <Field>
        <FieldLabel htmlFor="grow">Grows to five lines</FieldLabel>
        <Textarea id="grow" rows={1} maxRows={5} placeholder="Press Enter a few times" />
        <FieldDescription>Starts at one line, then scrolls.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel htmlFor="fixed">Fixed height</FieldLabel>
        <Textarea id="fixed" autoGrow={false} rows={4} placeholder="Always four lines" />
        <FieldDescription>Drag the corner to resize it.</FieldDescription>
      </Field>
    </div>
  );
}
