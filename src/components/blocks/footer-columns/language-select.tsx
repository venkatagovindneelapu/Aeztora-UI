"use client"

import * as React from "react"
import { GlobeIcon } from "lucide-react"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { languages } from "./links"

export function LanguageSelect() {
  const [language, setLanguage] = React.useState("en")

  return (
    <Select
      items={languages}
      value={language}
      onValueChange={(value) => setLanguage(value ?? "en")}
    >
      <SelectTrigger size="sm" aria-label="Language">
        <GlobeIcon aria-hidden className="text-muted-foreground" />
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end" side="top" alignItemWithTrigger={false}>
        {languages.map((item) => (
          <SelectItem key={item.value} value={item.value} lang={item.value}>
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
