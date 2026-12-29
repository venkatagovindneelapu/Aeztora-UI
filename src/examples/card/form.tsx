import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

export default function CardForm() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>New project</CardTitle>
        <CardDescription>You can change all of this later.</CardDescription>
      </CardHeader>
      <CardContent>
        <form id="new-project">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="project-name">Name</FieldLabel>
              <Input id="project-name" defaultValue="Spring catalogue" />
            </Field>
            <Field>
              <FieldLabel htmlFor="project-access">Who can open it</FieldLabel>
              <NativeSelect id="project-access" className="w-full">
                <NativeSelectOption>Everyone in the studio</NativeSelectOption>
                <NativeSelectOption>Only people I invite</NativeSelectOption>
              </NativeSelect>
              <FieldDescription>Guests never see the budget.</FieldDescription>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="ghost">Cancel</Button>
        <Button type="submit" form="new-project">Create project</Button>
      </CardFooter>
    </Card>
  );
}
