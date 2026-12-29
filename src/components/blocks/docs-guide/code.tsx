"use client"

import { CopyButton } from "@/components/ui/copy-button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { languages, type Language } from "./data"

/** The same sample in three languages. All samples on the page switch together. */
export function Code({ samples, account, language, onLanguage }: { samples: Record<Language, (account: string) => string>; account: string; language: Language; onLanguage: (language: Language) => void }) {
  return (
    <Tabs value={language} onValueChange={(value) => onLanguage(value as Language)} className="mt-5 gap-0 overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
      <div className="flex h-11 items-center justify-between border-b pr-2 pl-3">
        <TabsList variant="line" className="h-full!">
          {languages.map((item) => (
            <TabsTrigger key={item.id} value={item.id} className="px-2">
              {item.name}
            </TabsTrigger>
          ))}
        </TabsList>
        <CopyButton value={samples[language](account)} aria-label="Copy the code" />
      </div>
      {languages.map((item) => (
        <TabsContent key={item.id} value={item.id}>
          <pre tabIndex={0} className="overflow-x-auto p-4 font-mono text-[0.8125rem] leading-6 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset">
            {samples[item.id](account)
              .split("\n")
              .map((line, i) => (
                <span key={i} className={line.trimStart().startsWith("#") || line.trimStart().startsWith("//") ? "block text-muted-foreground" : line.includes(account) ? "block text-brand" : "block"}>
                  {line || " "}
                </span>
              ))}
          </pre>
        </TabsContent>
      ))}
    </Tabs>
  )
}
