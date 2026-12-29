import { AtSignIcon, CheckIcon, LockIcon } from "lucide-react";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";

export default function InputGroupStates() {
  return (
    <FieldGroup className="max-w-sm">
      <Field>
        <FieldLabel htmlFor="handle-checking">Checking</FieldLabel>
        <InputGroup>
          <InputGroupInput id="handle-checking" defaultValue="maya-lind" />
          <InputGroupAddon>
            <AtSignIcon />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <Spinner />
          </InputGroupAddon>
        </InputGroup>
      </Field>
      <Field>
        <FieldLabel htmlFor="handle-free">Available</FieldLabel>
        <InputGroup>
          <InputGroupInput id="handle-free" defaultValue="maya-lindqvist" />
          <InputGroupAddon>
            <AtSignIcon />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <CheckIcon className="text-success" />
          </InputGroupAddon>
        </InputGroup>
        <FieldDescription>This handle is free.</FieldDescription>
      </Field>
      <Field data-invalid>
        <FieldLabel htmlFor="handle-taken">Taken</FieldLabel>
        <InputGroup>
          <InputGroupInput id="handle-taken" defaultValue="maya" aria-invalid />
          <InputGroupAddon>
            <AtSignIcon />
          </InputGroupAddon>
        </InputGroup>
        <FieldError>Someone already uses maya. Try adding your surname.</FieldError>
      </Field>
      <Field data-disabled>
        <FieldLabel htmlFor="handle-locked">Locked</FieldLabel>
        <InputGroup>
          <InputGroupInput id="handle-locked" defaultValue="harbor-admin" disabled />
          <InputGroupAddon>
            <AtSignIcon />
          </InputGroupAddon>
          <InputGroupAddon align="inline-end">
            <LockIcon />
          </InputGroupAddon>
        </InputGroup>
      </Field>
    </FieldGroup>
  );
}
