/** Marks the typed words inside a text. */
export function Highlight({ text, query }: { text: string; query: string }) {
  const words = query
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 1)
    .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
  if (!words.length) return text

  return text
    .split(new RegExp(`(${words.join("|")})`, "gi"))
    .map((part, index) =>
      index % 2 ? (
        <mark
          key={index}
          className="rounded-xs bg-brand/15 text-foreground dark:bg-brand/35"
        >
          {part}
        </mark>
      ) : (
        part
      )
    )
}
