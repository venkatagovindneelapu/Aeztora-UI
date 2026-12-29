"use client"

import * as React from "react"

/** Goes to a page when its letter is pressed, unless someone is typing. Returns the key that was hit last. */
export function useLetterKeys(links: { path: string; key: string }[]) {
  const [pressed, setPressed] = React.useState<string | null>(null)

  React.useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const press = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return
      if ((event.target as HTMLElement).closest?.("input, textarea, select, [contenteditable], [role=dialog]")) return
      const link = links.find((item) => item.key === event.key.toLowerCase())
      if (!link) return
      setPressed(link.key)
      clearTimeout(timer)
      timer = setTimeout(() => setPressed(null), 260)
      window.location.hash = link.path
    }
    document.addEventListener("keydown", press)
    return () => {
      clearTimeout(timer)
      document.removeEventListener("keydown", press)
    }
  }, [links])

  return pressed
}
