"use client"

import * as React from "react"

import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Textarea } from "@/components/ui/textarea"

import { ContactField } from "./contact-field"
import { bioLimit, countChanges, findErrors, savedProfile, zones, type Errors, type Profile } from "./data"
import { HandleField } from "./handle-field"
import { LinksField } from "./links-field"
import { PhotoField } from "./photo-field"
import { ProfilePreview } from "./profile-preview"
import { SaveBar } from "./save-bar"

export function SettingsProfile() {
  const [saved, setSaved] = React.useState<Profile>(savedProfile)
  const [draft, setDraft] = React.useState<Profile>(savedProfile)
  const [tried, setTried] = React.useState(false)
  const [justSaved, setJustSaved] = React.useState(false)

  const changes = countChanges(draft, saved)
  const errors: Errors = tried ? findErrors(draft) : {}

  React.useEffect(() => {
    if (!justSaved) return
    const timer = setTimeout(() => setJustSaved(false), 2200)
    return () => clearTimeout(timer)
  }, [justSaved])

  function set<Key extends keyof Profile>(key: Key, value: Profile[Key]) {
    setJustSaved(false)
    setDraft((current) => ({ ...current, [key]: value }))
  }

  const text = (key: "name" | "pronouns" | "title" | "email" | "phone") => ({
    value: draft[key],
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => set(key, event.target.value),
  })

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const first = Object.keys(findErrors(draft))[0]
    if (first) {
      setTried(true)
      event.currentTarget.querySelector<HTMLElement>(`#${first}`)?.focus()
      return
    }
    const next = { ...draft, links: draft.links.filter((link) => link.trim()) }
    setSaved(next)
    setDraft(next)
    setTried(false)
    setJustSaved(true)
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      className="flex min-h-svh w-full flex-col bg-background text-foreground [&_:is(input,textarea,select)]:scroll-mb-24"
    >
      <div className="mx-auto grid w-full max-w-5xl flex-1 content-start gap-x-16 gap-y-8 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:py-12">
        <header className="lg:col-span-2">
          <h1 className="text-xl font-semibold tracking-tight">Your profile</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            This is how clients and teammates find you in Tolkhuis.
          </p>
        </header>

        <FieldGroup className="gap-6">
          <PhotoField
            photo={draft.photo}
            name={draft.name}
            onChange={(photo) => set("photo", photo)}
          />
          <div className="grid gap-x-4 gap-y-6 sm:grid-cols-[minmax(0,1fr)_9rem]">
            <Field data-invalid={Boolean(errors["profile-name"])}>
              <FieldLabel htmlFor="profile-name">Name</FieldLabel>
              <Input
                id="profile-name"
                autoComplete="name"
                aria-invalid={Boolean(errors["profile-name"])}
                aria-describedby="profile-name-error"
                {...text("name")}
              />
              <FieldError id="profile-name-error">{errors["profile-name"]}</FieldError>
            </Field>
            <Field>
              <FieldLabel htmlFor="profile-pronouns" optional>
                Pronouns
              </FieldLabel>
              <Input id="profile-pronouns" autoComplete="off" {...text("pronouns")} />
            </Field>
          </div>
          <HandleField
            value={draft.handle}
            saved={saved.handle}
            error={errors["profile-handle"]}
            onChange={(handle) => set("handle", handle)}
          />
          <Field>
            <FieldLabel htmlFor="profile-title">Job title</FieldLabel>
            <Input id="profile-title" autoComplete="organization-title" {...text("title")} />
          </Field>
          <Field data-invalid={Boolean(errors["profile-bio"])}>
            <FieldLabel htmlFor="profile-bio">About you</FieldLabel>
            <Textarea
              id="profile-bio"
              rows={3}
              showCount
              softLimit
              maxLength={bioLimit}
              aria-describedby="profile-bio-error"
              value={draft.bio}
              onChange={(event) => set("bio", event.target.value)}
            />
            <FieldError id="profile-bio-error">{errors["profile-bio"]}</FieldError>
          </Field>

          <div className="grid gap-6 border-t pt-6">
            <ContactField
              id="profile-email"
              label="Email"
              type="email"
              autoComplete="email"
              audience={draft.emailFor}
              onAudienceChange={(value) => set("emailFor", value)}
              error={errors["profile-email"]}
              {...text("email")}
            />
            <ContactField
              id="profile-phone"
              label="Phone"
              type="tel"
              autoComplete="tel"
              audience={draft.phoneFor}
              onAudienceChange={(value) => set("phoneFor", value)}
              {...text("phone")}
            />
            <Field>
              <FieldLabel htmlFor="profile-zone">Where you work</FieldLabel>
              <NativeSelect
                id="profile-zone"
                className="w-full sm:w-60"
                value={draft.zone}
                aria-describedby="profile-zone-note"
                onChange={(event) => set("zone", event.target.value)}
              >
                {zones.map((zone) => (
                  <NativeSelectOption key={zone.value} value={zone.value}>
                    {zone.label}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
              <FieldDescription id="profile-zone-note">
                People see your local time before they call.
              </FieldDescription>
            </Field>
          </div>

          <div className="border-t pt-6">
            <LinksField
              links={draft.links}
              errors={errors}
              onChange={(links) => set("links", links)}
            />
          </div>
        </FieldGroup>

        <aside aria-label="Preview" className="lg:sticky lg:top-12 lg:self-start">
          <ProfilePreview profile={draft} />
        </aside>
      </div>

      <SaveBar
        changes={changes}
        problems={Object.keys(errors).length}
        saved={justSaved && !changes}
        onDiscard={() => {
          setDraft(saved)
          setTried(false)
        }}
      />
    </form>
  )
}
