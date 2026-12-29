"use client"

import * as React from "react"
import { UploadIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

import { initials } from "./data"

const maxBytes = 2 * 1024 * 1024

export function PhotoField({
  photo,
  name,
  onChange,
}: {
  photo: string | null
  name: string
  onChange: (photo: string | null) => void
}) {
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [error, setError] = React.useState("")

  function pick(file: File | undefined) {
    if (!file) return
    if (!/^image\/(png|jpeg|webp)$/.test(file.type))
      return setError("That file is not a picture. Choose a PNG, JPG or WebP.")
    if (file.size > maxBytes)
      return setError(
        `That picture is ${(file.size / 1024 / 1024).toFixed(1)} MB. Choose one under 2 MB.`
      )
    setError("")
    onChange(URL.createObjectURL(file))
  }

  return (
    <div className="flex items-center gap-4">
      <Avatar size="xl">
        {photo ? <AvatarImage src={photo} alt="" /> : null}
        <AvatarFallback>{initials(name) || "?"}</AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => inputRef.current?.click()}
          >
            <UploadIcon data-icon="inline-start" />
            {photo ? "Change photo" : "Upload photo"}
          </Button>
          {photo ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setError("")
                onChange(null)
              }}
            >
              Remove
            </Button>
          ) : null}
        </div>
        <p
          role={error ? "alert" : undefined}
          className={
            error
              ? "mt-1.5 text-[0.8rem] text-destructive"
              : "mt-1.5 text-[0.8rem] text-muted-foreground"
          }
        >
          {error || "Square works best. PNG, JPG or WebP, up to 2 MB."}
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          aria-label="Profile photo"
          tabIndex={-1}
          className="sr-only"
          onChange={(event) => {
            pick(event.target.files?.[0])
            event.target.value = ""
          }}
        />
      </div>
    </div>
  )
}
