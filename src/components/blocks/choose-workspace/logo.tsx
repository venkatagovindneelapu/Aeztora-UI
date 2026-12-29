/** The product's own mark: two signs on a post. */
export function Logo() {
  return (
    <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
      <svg viewBox="0 0 16 16" fill="currentColor" className="size-4" aria-hidden>
        <path d="M7.25 1.5h1.5v13h-1.5z" />
        <path d="M3.5 3h7.75l1.75 1.75-1.75 1.75H3.5z" />
        <path d="M12.5 8H4.75L3 9.75l1.75 1.75h7.75z" />
      </svg>
    </span>
  )
}
