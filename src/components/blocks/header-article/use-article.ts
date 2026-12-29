"use client"

import * as React from "react"

export type Chapter = { id: string; name: string; words: number }

/** Words most people read in a minute. */
export const pace = 220

/**
 * Reads the article on the page: its title from the `h1`, its chapters from every `h2` with an id,
 * and how long each one is. Nothing has to be passed in.
 */
export function useArticle() {
  const [found, setFound] = React.useState<{ title: string; chapters: Chapter[] }>({ title: "", chapters: [] })
  const [past, setPast] = React.useState(false)
  // How much of each chapter has gone by, 0 to 1.
  const [read, setRead] = React.useState<number[]>([])

  React.useEffect(() => {
    const article = document.querySelector("article")
    const title = article?.querySelector("h1")
    if (!article || !title) return
    const heads = [...article.querySelectorAll<HTMLElement>("h2[id]")]

    const count = (head: HTMLElement) => {
      let words = 0
      for (let node = head.nextElementSibling; node && !node.matches("h2[id]"); node = node.nextElementSibling) {
        words += (node.textContent ?? "").split(/\s+/).filter(Boolean).length
      }
      return words
    }

    let frame = 0
    const look = () => {
      frame = 0
      // The line people read at, a little under the header.
      const line = window.innerHeight * 0.4
      const tops = [...heads.map((head) => head.getBoundingClientRect().top), article.getBoundingClientRect().bottom]
      setPast(title.getBoundingClientRect().bottom < 64)
      setRead(heads.map((_, index) => Math.min(1, Math.max(0, (line - tops[index]) / (tops[index + 1] - tops[index])))))
    }
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(look)
    }
    const start = requestAnimationFrame(() => {
      setFound({ title: title.textContent ?? "", chapters: heads.map((head) => ({ id: head.id, name: head.textContent ?? "", words: count(head) })) })
      look()
    })
    window.addEventListener("scroll", scroll, { passive: true })
    window.addEventListener("resize", scroll)
    return () => {
      cancelAnimationFrame(start)
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", scroll)
      window.removeEventListener("resize", scroll)
    }
  }, [])

  const left = found.chapters.reduce((sum, chapter, index) => sum + chapter.words * (1 - (read[index] ?? 0)), 0)
  return { ...found, past, read, minutes: Math.ceil(left / pace) }
}
