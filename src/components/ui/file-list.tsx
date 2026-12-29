"use client"

import * as React from "react"
import { ArrowUpIcon, FileArchiveIcon, FileAudioIcon, FileCodeIcon, FileIcon, FileImageIcon, FileSpreadsheetIcon, FileTextIcon, FileVideoIcon, FolderIcon, RotateCwIcon } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

type FileListItem = {
  id: string
  /** With its ending: the icon and the type come from it. */
  name: string
  /** In bytes. */
  size: number
  /** When it was changed, as `2027-05-14`. */
  changed: string
  /** Shows a folder. */
  folder?: boolean
  /** A small picture instead of the icon. */
  preview?: string
  /** From 0 to 100 while the file is still on its way. */
  progress?: number
  /** Why the upload failed. */
  error?: string
}

const kinds = [
  { name: "Photos", icon: FileImageIcon, ends: "jpg jpeg png webp gif svg heic tiff", colour: "bg-chart-1" },
  { name: "Video", icon: FileVideoIcon, ends: "mp4 mov webm mkv", colour: "bg-chart-5" },
  { name: "Sound", icon: FileAudioIcon, ends: "mp3 wav flac m4a ogg", colour: "bg-chart-4" },
  { name: "Tables", icon: FileSpreadsheetIcon, ends: "xlsx xls csv numbers", colour: "bg-chart-3" },
  { name: "Text", icon: FileTextIcon, ends: "pdf doc docx txt md pages", colour: "bg-chart-2" },
  { name: "Code", icon: FileCodeIcon, ends: "ts tsx js json html css py sql", colour: "bg-foreground/70" },
  { name: "Archives", icon: FileArchiveIcon, ends: "zip tar gz 7z rar", colour: "bg-foreground/45" },
]
const other = { name: "Other", icon: FileIcon, colour: "bg-foreground/25" }

function kindOf(file: FileListItem) {
  if (file.folder) return { name: "Folders", icon: FolderIcon, colour: "bg-foreground/60" }
  const end = file.name.split(".").pop()?.toLowerCase() ?? ""
  return kinds.find((kind) => kind.ends.split(" ").includes(end)) ?? other
}

/** 4821000 becomes `4.8 MB`. */
function fileSize(bytes: number) {
  if (bytes < 1000) return `${bytes} B`
  const step = Math.min(3, Math.floor(Math.log10(bytes) / 3))
  const value = bytes / 1000 ** step
  return `${value < 10 ? value.toFixed(1) : Math.round(value)} ${["B", "KB", "MB", "GB"][step]}`
}
const day = new Intl.DateTimeFormat("en-US", { day: "numeric", month: "short", timeZone: "UTC" })

type SortBy = "name" | "changed" | "size"

/** Files with their type, size and date. The strip on top shows which kind takes the room: point at a part to find its files. */
function FileList({
  label,
  files,
  value,
  defaultValue = [],
  onValueChange,
  onOpen,
  onRetry,
  selectable = true,
  showSpace = true,
  defaultSort = "name",
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "defaultValue"> & {
  /** What the files belong to, for screen readers. */
  label: string
  files: FileListItem[]
  /** Ids of the ticked files. Use with `onValueChange`. */
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  /** Makes every name a button. */
  onOpen?: (file: FileListItem) => void
  /** Shows a button next to a failed upload. */
  onRetry?: (file: FileListItem) => void
  selectable?: boolean
  /** Shows how the space is shared between kinds of files. */
  showSpace?: boolean
  defaultSort?: SortBy
}) {
  const calm = useReducedMotion()
  const [inner, setInner] = React.useState(defaultValue)
  const [sort, setSort] = React.useState<{ by: SortBy; down: boolean }>({ by: defaultSort, down: defaultSort !== "name" })
  const [near, setNear] = React.useState<string | null>(null)
  const ticked = value ?? inner
  const total = files.reduce((sum, file) => sum + file.size, 0)

  const change = (next: string[]) => {
    setInner(next)
    onValueChange?.(next)
  }
  const shown = [...files].sort((a, b) => {
    if (!!a.folder !== !!b.folder) return a.folder ? -1 : 1
    const order = sort.by === "size" ? a.size - b.size : a[sort.by].localeCompare(b[sort.by], "en-US", { numeric: true })
    return sort.down ? -order : order
  })
  const spaces = [...new Map(files.map((file) => [kindOf(file).name, kindOf(file)])).values()]
    .map((kind) => ({ ...kind, size: files.filter((file) => kindOf(file).name === kind.name).reduce((sum, file) => sum + file.size, 0) }))
    .sort((a, b) => b.size - a.size)

  const line = cn("grid items-center gap-x-2 pr-3", selectable ? "grid-cols-[2.25rem_minmax(0,1fr)_4.25rem] @sm:grid-cols-[2.25rem_minmax(0,1fr)_4.5rem_4.5rem]" : "grid-cols-[minmax(0,1fr)_4.25rem] pl-3 @sm:grid-cols-[minmax(0,1fr)_4.5rem_4.5rem]")
  const heading = (by: SortBy, text: string, className?: string) => (
    <span role="columnheader" aria-sort={sort.by === by ? (sort.down ? "descending" : "ascending") : undefined} className={cn("flex", className)}>
      <button
        type="button"
        onClick={() => setSort({ by, down: sort.by === by ? !sort.down : by !== "name" })}
        className={cn("flex h-7 items-center gap-1 rounded-sm outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50", sort.by === by && "text-foreground")}
      >
        {text}
        <ArrowUpIcon className={cn("size-3 transition-[transform,opacity] duration-200 motion-reduce:transition-none", sort.down && "rotate-180", sort.by !== by && "opacity-0")} />
      </button>
    </span>
  )

  return (
    <div data-slot="file-list" className={cn("@container w-full min-w-0 rounded-xl bg-muted p-1 text-sm ring-1 ring-foreground/5", className)} {...props}>
      {showSpace && total > 0 && (
        <div className="px-2 pt-2 pb-2.5" onPointerLeave={() => setNear(null)}>
          <div aria-hidden className="flex h-2 gap-0.5">
            {spaces.map((kind) => (
              <span
                key={kind.name}
                onPointerEnter={() => setNear(kind.name)}
                style={{ flexGrow: Math.max(kind.size / total, 0.015) }}
                className={cn("relative basis-0 transition-opacity duration-150 after:absolute after:-inset-y-2 after:inset-x-0", kind.colour, near && near !== kind.name && "opacity-25")}
              />
            ))}
          </div>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
            {spaces.map((kind) => (
              <li key={kind.name} onPointerEnter={() => setNear(kind.name)} className={cn("flex items-center gap-1.5 transition-opacity duration-150", near && near !== kind.name && "opacity-40")}>
                <span aria-hidden className={cn("size-2", kind.colour)} />
                {kind.name}
                <span className="text-muted-foreground tabular-nums">{fileSize(kind.size)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div role="table" aria-label={label} className="overflow-hidden rounded-lg bg-card shadow-raised ring-1 ring-foreground/10">
        <div role="row" className={cn(line, "h-9 border-b text-xs font-medium text-muted-foreground")}>
          {selectable && (
            <span role="columnheader" className="flex justify-center">
              <Checkbox aria-label="All files" checked={ticked.length > 0 && ticked.length === files.length} indeterminate={ticked.length > 0 && ticked.length < files.length} onCheckedChange={(on) => change(on ? files.map((file) => file.id) : [])} />
            </span>
          )}
          {heading("name", "Name")}
          {heading("changed", "Changed", "hidden @sm:flex")}
          {heading("size", "Size", "flex-row-reverse *:flex-row-reverse")}
        </div>
        {shown.map((file) => {
          const kind = kindOf(file)
          const on = ticked.includes(file.id)
          const loading = file.progress !== undefined && file.progress < 100 && !file.error
          return (
            <motion.div
              key={file.id}
              layout={calm ? false : "position"}
              transition={{ type: "spring", duration: 0.4, bounce: 0.08 }}
              role="row"
              data-slot="file-list-row"
              aria-selected={selectable ? on : undefined}
              className={cn(line, "relative min-h-11 border-b py-1.5 transition-[background-color,opacity] last:border-b-0 hover:bg-muted/60", on && "bg-muted/80", near && near !== kind.name && "opacity-35")}
            >
              {selectable && (
                <span role="cell" className="flex justify-center">
                  <Checkbox aria-label={`Select ${file.name}`} checked={on} onCheckedChange={(next) => change(next ? [...ticked, file.id] : ticked.filter((id) => id !== file.id))} />
                </span>
              )}
              <span role="cell" className="flex min-w-0 items-center gap-2.5">
                {file.preview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={file.preview} alt="" className="size-8 shrink-0 rounded-sm object-cover ring-1 ring-foreground/10" />
                ) : (
                  <span className="flex size-8 shrink-0 items-center justify-center text-muted-foreground">
                    <kind.icon className="size-4.5" strokeWidth={1.75} />
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  {onOpen ? (
                    <button type="button" onClick={() => onOpen(file)} className="block max-w-full truncate rounded-sm text-left underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50">
                      {file.name}
                    </button>
                  ) : (
                    <span className="block truncate">{file.name}</span>
                  )}
                  {file.error ? (
                    <span className="block truncate text-xs text-destructive">{file.error}</span>
                  ) : loading ? (
                    <span className="block text-xs text-muted-foreground tabular-nums">{`${Math.round(file.progress!)}%, ${fileSize((file.size * file.progress!) / 100)} sent`}</span>
                  ) : (
                    <span className="block text-xs text-muted-foreground @sm:hidden">{day.format(new Date(`${file.changed}T00:00:00Z`))}</span>
                  )}
                </span>
                {file.error && onRetry && (
                  <Button variant="outline" size="sm" onClick={() => onRetry(file)}>
                    <RotateCwIcon data-icon="inline-start" />
                    Again
                  </Button>
                )}
              </span>
              <span role="cell" className="hidden text-muted-foreground tabular-nums @sm:block">{day.format(new Date(`${file.changed}T00:00:00Z`))}</span>
              <span role="cell" className="text-right tabular-nums">{fileSize(file.size)}</span>
              {loading && (
                <span role="progressbar" aria-label={file.name} aria-valuenow={Math.round(file.progress!)} aria-valuemin={0} aria-valuemax={100} className="absolute inset-x-0 -bottom-px z-1 h-0.5">
                  <span className="block h-full origin-left bg-brand transition-transform duration-300 ease-out motion-reduce:transition-none" style={{ transform: `scaleX(${file.progress! / 100})` }} />
                </span>
              )}
            </motion.div>
          )
        })}
      </div>
      <div aria-live="polite" className="flex h-8 items-center gap-3 px-2 pt-1 text-xs text-muted-foreground tabular-nums">
        {ticked.length > 0 ? (
          <span className="text-foreground">{`${ticked.length} selected, ${fileSize(files.filter((file) => ticked.includes(file.id)).reduce((sum, file) => sum + file.size, 0))}`}</span>
        ) : (
          <span>{`${files.length} ${files.length === 1 ? "file" : "files"}, ${fileSize(total)}`}</span>
        )}
      </div>
    </div>
  )
}

export { FileList, fileSize, type FileListItem }
