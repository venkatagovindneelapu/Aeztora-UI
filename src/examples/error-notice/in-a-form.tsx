import { Button } from "@/components/ui/button";
import { ErrorNotice } from "@/components/ui/error-notice";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function ErrorNoticeInAForm() {
  return (
    <form className="flex w-full max-w-sm flex-col gap-3">
      <Field>
        <FieldLabel htmlFor="shop-address">Shop address</FieldLabel>
        <Input id="shop-address" defaultValue="fern-and-flint" />
      </Field>
      <ErrorNotice
        size="sm"
        className="shadow-none"
        title="This address could not be saved"
        description="You are offline. What you typed stays here."
        onRetry={() => new Promise((done) => setTimeout(done, 700))}
        successText="Address saved"
      />
      <Button type="button" className="self-start">
        Save address
      </Button>
    </form>
  );
}
