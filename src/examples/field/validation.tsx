"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function FieldValidation() {
  const [slug, setSlug] = React.useState("Spring Launch!");
  const [email, setEmail] = React.useState("maya@harbor");
  const [checked, setChecked] = React.useState(true);

  const slugErrors = [
    /[A-Z]/.test(slug) && { message: "Use lower case letters only." },
    /[^\w-]/.test(slug) && { message: "Replace spaces and symbols with dashes." },
  ].filter((error) => error !== false);
  const emailError = /^\S+@\S+\.\S+$/.test(email) ? undefined : "Add the part after the dot, like .com.";

  return (
    <form
      noValidate
      className="w-full max-w-sm"
      onSubmit={(event) => {
        event.preventDefault();
        setChecked(true);
      }}
    >
      <FieldGroup>
        <Field data-invalid={checked && slugErrors.length > 0}>
          <FieldLabel htmlFor="page-slug">Page address</FieldLabel>
          <Input
            id="page-slug"
            value={slug}
            onChange={(event) => setSlug(event.target.value)}
            aria-invalid={checked && slugErrors.length > 0}
          />
          {checked && slugErrors.length > 0 ? (
            <FieldError errors={slugErrors} />
          ) : (
            <FieldDescription>harbor.studio/{slug || "page"}</FieldDescription>
          )}
        </Field>
        <Field data-invalid={checked && !!emailError}>
          <FieldLabel htmlFor="page-email">Contact email</FieldLabel>
          <Input
            id="page-email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={checked && !!emailError}
          />
          {checked ? <FieldError>{emailError}</FieldError> : null}
        </Field>
        <Field orientation="horizontal">
          <Button type="submit">Publish page</Button>
        </Field>
      </FieldGroup>
    </form>
  );
}
