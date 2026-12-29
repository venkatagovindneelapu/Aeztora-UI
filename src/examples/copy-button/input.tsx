import { LinkIcon } from "lucide-react";
import { CopyButton } from "@/components/ui/copy-button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";

const link = "https://example.com/invite/4f9k-2mzt";

export default function CopyButtonInput() {
  return (
    <Field className="w-full max-w-sm">
      <FieldLabel htmlFor="invite-link">Invite link</FieldLabel>
      <InputGroup>
        <InputGroupAddon>
          <LinkIcon />
        </InputGroupAddon>
        <InputGroupInput id="invite-link" readOnly value={link} />
        <InputGroupAddon align="inline-end">
          <CopyButton value={link} size="icon-xs" aria-label="Copy invite link" />
        </InputGroupAddon>
      </InputGroup>
      <FieldDescription>Anyone with this link can join until Friday.</FieldDescription>
    </Field>
  );
}
