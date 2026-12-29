"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { cn } from "@/lib/utils"

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import {
  ArrowUpIcon,
  FileIcon,
  FileTextIcon,
  ImageIcon,
  PaperclipIcon,
  SquareIcon,
  TableIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react"

type PromptInputStatus = "ready" | "submitted" | "streaming" | "error"

type PromptInputFile = {
  id: string
  name: string
  /** Size in bytes. */
  size?: number
  /** MIME type, such as "image/png". */
  type?: string
  /** The browser file, when it was added by hand, drop or paste. */
  file?: File
  /** Set this while you upload it. Sending waits until every file is "done". */
  state?: "uploading" | "error" | "done"
}

type PromptInputCommand = {
  /** The word people type after the trigger. */
  name: string
  description?: string
  icon?: React.ReactNode
  /** Text to put in the box when picked. The default is the command and a space. Use "" to clear it. */
  insert?: string
}

type KeyHandler = (event: React.KeyboardEvent<HTMLTextAreaElement>) => boolean

type PromptInputContextValue = {
  text: string
  /** Replaces the text and puts the caret where you say. */
  setText: (text: string, caret?: number) => void
  /** What the text box reports while someone types. */
  onType: (text: string, caret: number) => void
  caret: number
  setCaret: (caret: number) => void
  files: PromptInputFile[]
  addFiles: (files: Iterable<File>) => void
  removeFile: (id: string) => void
  openFilePicker: () => void
  status: PromptInputStatus
  disabled: boolean
  busy: boolean
  canSend: boolean
  stop?: () => void
  formRef: React.RefObject<HTMLFormElement | null>
  textareaRef: React.RefObject<HTMLTextAreaElement | null>
  keyHandlers: React.RefObject<Set<KeyHandler>>
  list: { id: string; activeId?: string } | null
  setList: (list: { id: string; activeId?: string } | null) => void
}

const PromptInputContext = React.createContext<PromptInputContextValue | null>(
  null
)

function usePromptInput() {
  const context = React.useContext(PromptInputContext)
  if (!context) {
    throw new Error("Put PromptInput parts inside <PromptInput>.")
  }
  return context
}

/** Holds a value on its own until the parent takes over. */
function useOwnOrGiven<T>(
  given: T | undefined,
  initial: T,
  onChange?: (value: T) => void
) {
  const [own, setOwn] = React.useState(initial)
  const set = (next: T) => {
    setOwn(next)
    onChange?.(next)
  }
  return [given ?? own, set] as const
}

function PromptInput({
  className,
  children,
  value,
  defaultValue = "",
  onValueChange,
  files: filesProp,
  defaultFiles = [],
  onFilesChange,
  accept,
  maxFiles = 10,
  status = "ready",
  disabled = false,
  onSend,
  onStop,
  ...props
}: Omit<React.ComponentProps<"form">, "defaultValue" | "onSubmit"> & {
  /** The text, when you hold the state yourself. */
  value?: string
  /** Text to start with. */
  defaultValue?: string
  /** Called on every change of the text. */
  onValueChange?: (value: string) => void
  /** The attached files, when you hold the state yourself. */
  files?: PromptInputFile[]
  /** Files to start with. */
  defaultFiles?: PromptInputFile[]
  /** Called when a file is added or removed. */
  onFilesChange?: (files: PromptInputFile[]) => void
  /** File types to allow, such as "image/*,.pdf". Everything is allowed when it is empty. */
  accept?: string
  /** The most files one message can carry. */
  maxFiles?: number
  /** What the assistant is doing. "submitted" and "streaming" turn send into stop. */
  status?: PromptInputStatus
  /** Turn the whole box off. */
  disabled?: boolean
  /** Called with the trimmed text and the files. The box clears itself after. */
  onSend?: (message: { text: string; files: PromptInputFile[] }) => void
  /** Called when someone presses stop. */
  onStop?: () => void
}) {
  const [text, setTextValue] = useOwnOrGiven(value, defaultValue, onValueChange)
  const [files, setFiles] = useOwnOrGiven(
    filesProp,
    defaultFiles,
    onFilesChange
  )
  const [caret, setCaret] = React.useState(defaultValue.length)
  const [list, setList] = React.useState<PromptInputContextValue["list"]>(null)
  const [dragging, setDragging] = React.useState(false)
  const formRef = React.useRef<HTMLFormElement>(null)
  const textareaRef = React.useRef<HTMLTextAreaElement>(null)
  const pickerRef = React.useRef<HTMLInputElement>(null)
  const keyHandlers = React.useRef(new Set<KeyHandler>())
  const nextId = React.useRef(0)
  const idPrefix = React.useId()

  const busy = status === "submitted" || status === "streaming"
  const waiting = files.some((file) => file.state && file.state !== "done")
  const canSend =
    !busy && !disabled && !waiting && (text.trim() !== "" || files.length > 0)

  function onType(next: string, nextCaret: number) {
    setTextValue(next)
    setCaret(nextCaret)
  }

  function setText(next: string, nextCaret = next.length) {
    onType(next, nextCaret)
    // Put the caret back after React has written the new text.
    requestAnimationFrame(() =>
      textareaRef.current?.setSelectionRange(nextCaret, nextCaret)
    )
  }

  function addFiles(added: Iterable<File>) {
    const allowed = [...added].filter((file) => isAllowed(file, accept))
    if (!allowed.length) return
    setFiles(
      [
        ...files,
        ...allowed.map((file) => ({
          id: `${idPrefix}${nextId.current++}`,
          name: file.name,
          size: file.size,
          type: file.type,
          file,
        })),
      ].slice(0, maxFiles)
    )
  }

  function send() {
    if (!canSend) return
    onSend?.({ text: text.trim(), files })
    onType("", 0)
    setFiles([])
    textareaRef.current?.focus()
  }

  const isFileDrag = (event: React.DragEvent) =>
    !disabled && event.dataTransfer.types.includes("Files")

  return (
    <PromptInputContext.Provider
      value={{
        text,
        setText,
        onType,
        caret,
        setCaret,
        files,
        addFiles,
        removeFile: (id) => {
          setFiles(files.filter((file) => file.id !== id))
          textareaRef.current?.focus()
        },
        openFilePicker: () => pickerRef.current?.click(),
        status,
        disabled,
        busy,
        canSend,
        stop: onStop,
        formRef,
        textareaRef,
        keyHandlers,
        list,
        setList,
      }}
    >
      <form
        ref={formRef}
        data-slot="prompt-input"
        data-status={status}
        data-dragging={dragging || undefined}
        data-disabled={disabled || undefined}
        onSubmit={(event) => {
          event.preventDefault()
          send()
        }}
        onDragOver={(event) => {
          if (!isFileDrag(event)) return
          event.preventDefault()
          setDragging(true)
        }}
        onDragLeave={(event) => {
          if (event.currentTarget.contains(event.relatedTarget as Node)) return
          setDragging(false)
        }}
        onDrop={(event) => {
          setDragging(false)
          if (!isFileDrag(event)) return
          event.preventDefault()
          addFiles(event.dataTransfer.files)
        }}
        className={cn(
          "group/prompt-input relative flex w-full min-w-0 flex-col rounded-xl border border-input bg-card text-card-foreground shadow-raised transition-[border-color,box-shadow] has-[textarea:focus-visible]:border-ring has-[textarea:focus-visible]:ring-3 has-[textarea:focus-visible]:ring-ring/20 data-disabled:opacity-60 data-dragging:border-ring data-[status=error]:border-destructive/60 data-[status=error]:has-[textarea:focus-visible]:ring-destructive/20",
          className
        )}
        {...props}
      >
        {children}
        <input
          ref={pickerRef}
          type="file"
          multiple
          hidden
          accept={accept}
          aria-label="Add files"
          onChange={(event) => {
            addFiles(event.target.files ?? [])
            event.target.value = ""
            textareaRef.current?.focus()
          }}
        />
        {dragging ? (
          <div className="pointer-events-none absolute inset-1 z-10 flex items-center justify-center gap-2 rounded-lg border border-dashed border-ring bg-card text-sm font-medium">
            <PaperclipIcon aria-hidden="true" className="size-4" />
            Drop files to attach them
          </div>
        ) : null}
      </form>
    </PromptInputContext.Provider>
  )
}

function isAllowed(file: File, accept?: string) {
  if (!accept) return true
  return accept.split(",").some((rule) => {
    const type = rule.trim().toLowerCase()
    if (type.startsWith(".")) return file.name.toLowerCase().endsWith(type)
    if (type.endsWith("/*")) return file.type.startsWith(type.slice(0, -1))
    return file.type === type
  })
}

/** Grows with the text up to its max height. Enter sends and Shift + Enter adds a line. */
function PromptInputTextarea({
  className,
  onChange,
  onKeyDown,
  onSelect,
  onPaste,
  placeholder = "Ask anything",
  "aria-label": ariaLabel = "Message",
  ...props
}: Omit<React.ComponentProps<"textarea">, "value" | "defaultValue" | "ref">) {
  const input = usePromptInput()
  const { text, textareaRef } = input

  // Browsers without field-sizing get the same growth from a measurement.
  React.useLayoutEffect(() => {
    const element = textareaRef.current
    if (!element || CSS.supports("field-sizing", "content")) return
    element.style.height = "auto"
    element.style.height = `${element.scrollHeight}px`
  }, [text, textareaRef])

  return (
    <textarea
      ref={textareaRef}
      data-slot="prompt-input-textarea"
      rows={1}
      value={text}
      disabled={input.disabled}
      placeholder={placeholder}
      aria-label={ariaLabel}
      aria-invalid={input.status === "error" || undefined}
      aria-autocomplete={input.list ? "list" : undefined}
      aria-haspopup={input.list ? "listbox" : undefined}
      aria-controls={input.list?.id}
      aria-activedescendant={input.list?.activeId}
      className={cn(
        "field-sizing-content max-h-52 min-h-16 w-full flex-1 resize-none scrollbar-thin bg-transparent px-3.5 pt-3 pb-1.5 text-base leading-6 outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed md:text-sm md:leading-5.5",
        className
      )}
      onChange={(event) => {
        onChange?.(event)
        input.onType(event.target.value, event.target.selectionStart)
      }}
      onSelect={(event) => {
        onSelect?.(event)
        input.setCaret(event.currentTarget.selectionStart)
      }}
      onPaste={(event) => {
        onPaste?.(event)
        if (event.defaultPrevented || !event.clipboardData.files.length) return
        event.preventDefault()
        input.addFiles(event.clipboardData.files)
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.defaultPrevented || event.nativeEvent.isComposing) return
        for (const handle of input.keyHandlers.current) {
          if (handle(event)) return event.preventDefault()
        }
        if (event.key === "Enter" && !event.shiftKey) {
          event.preventDefault()
          event.currentTarget.form?.requestSubmit()
        }
        if (
          event.key === "Backspace" &&
          event.currentTarget.value === "" &&
          input.files.length
        ) {
          input.removeFile(input.files[input.files.length - 1].id)
        }
      }}
      {...props}
    />
  )
}

/** The attached files, as small cards above the text. Renders nothing while there are none. */
function PromptInputFiles({
  className,
  ...props
}: Omit<React.ComponentProps<"ul">, "children">) {
  const { files, removeFile, disabled } = usePromptInput()
  if (!files.length) return null

  return (
    <ul
      data-slot="prompt-input-files"
      aria-label="Attached files"
      className={cn("flex flex-wrap gap-1.5 p-1.5 pb-0", className)}
      {...props}
    >
      {files.map((file) => (
        <li key={file.id} className="flex max-w-full min-w-0">
          <Attachment
            size="xs"
            state={file.state ?? "done"}
            className="max-w-56 shrink rounded-md bg-background"
          >
            <AttachmentMedia>
              <PromptInputFileIcon file={file} />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>{file.name}</AttachmentTitle>
              <AttachmentDescription>
                {file.state === "uploading"
                  ? "Uploading"
                  : file.state === "error"
                    ? "Upload failed"
                    : formatSize(file.size)}
              </AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction
                aria-label={`Remove ${file.name}`}
                disabled={disabled}
                onClick={() => removeFile(file.id)}
              >
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
        </li>
      ))}
    </ul>
  )
}

function PromptInputFileIcon({ file }: { file: PromptInputFile }) {
  if (file.state === "uploading") return <Spinner />
  if (file.state === "error") return <TriangleAlertIcon />
  if (file.type?.startsWith("image/")) return <ImageIcon />
  if (/\.(csv|xlsx?|tsv)$/i.test(file.name)) return <TableIcon />
  if (/\.(pdf|docx?|md|txt)$/i.test(file.name)) return <FileTextIcon />
  return <FileIcon />
}

function formatSize(bytes?: number) {
  if (bytes === undefined) return "File"
  if (bytes < 1000) return `${bytes} B`
  if (bytes < 1_000_000) return `${Math.round(bytes / 1000)} KB`
  return `${(bytes / 1_000_000).toFixed(1)} MB`
}

/** The row under the text. Put tools first and the submit button last. */
function PromptInputToolbar({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="prompt-input-toolbar"
      className={cn(
        "flex min-w-0 items-center gap-0.5 p-1.5 *:data-[slot=prompt-input-submit]:ml-auto",
        className
      )}
      {...props}
    />
  )
}

/** Opens the file picker. Files can also be dropped on the box or pasted into it. */
function PromptInputAttach({
  children,
  variant = "ghost",
  size = "icon-sm",
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) {
  const { openFilePicker, disabled } = usePromptInput()

  return (
    <Button
      data-slot="prompt-input-attach"
      type="button"
      variant={variant}
      size={size}
      disabled={disabled}
      aria-label="Attach files"
      onClick={(event) => {
        onClick?.(event)
        openFilePicker()
      }}
      {...props}
    >
      {children ?? <PaperclipIcon />}
    </Button>
  )
}

/** Sends the message, and turns into a stop button while the assistant answers. */
function PromptInputSubmit({
  className,
  children,
  size = "icon-sm",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "type" | "onClick">) {
  const { busy, canSend, stop } = usePromptInput()

  return (
    <Button
      data-slot="prompt-input-submit"
      type={busy ? "button" : "submit"}
      size={size}
      disabled={busy ? !stop : !canSend}
      aria-label={busy ? "Stop answering" : "Send message"}
      onClick={busy ? stop : undefined}
      className={cn(
        "[&_svg]:animate-in [&_svg]:duration-150 [&_svg]:fade-in-0 [&_svg]:zoom-in-75 motion-reduce:[&_svg]:animate-none",
        className
      )}
      {...props}
    >
      {children ??
        (busy ? (
          <SquareIcon className="size-3 fill-current" />
        ) : (
          <ArrowUpIcon />
        ))}
    </Button>
  )
}

/** A list that opens when someone types the trigger, such as "/" for commands or "@" for files. */
function PromptInputCommands({
  commands,
  trigger = "/",
  title = "Commands",
  onPick,
  className,
}: {
  /** What can be picked. The list narrows as people type. */
  commands: PromptInputCommand[]
  /** The character that opens the list. */
  trigger?: string
  /** Heading above the list. */
  title?: string
  /** Called with the picked command, after the text has changed. */
  onPick?: (command: PromptInputCommand) => void
  className?: string
}) {
  const { text, caret, setText, formRef, keyHandlers, setList, textareaRef } =
    usePromptInput()
  const id = React.useId()
  const [active, setActive] = React.useState(0)
  const [closedFor, setClosedFor] = React.useState<string>()
  const listRef = React.useRef<HTMLDivElement>(null)

  // The word being typed, when it starts with the trigger.
  const before = text.slice(0, caret)
  const start = Math.max(before.lastIndexOf(" "), before.lastIndexOf("\n")) + 1
  const word = before.slice(start)
  const query = word.startsWith(trigger)
    ? word.slice(trigger.length).toLowerCase()
    : null
  const found =
    query === null
      ? []
      : commands.filter((command) => command.name.toLowerCase().includes(query))
  const open = found.length > 0 && closedFor !== word
  const index = Math.min(active, found.length - 1)

  function pick(command: PromptInputCommand) {
    const inserted = command.insert ?? `${trigger}${command.name} `
    const rest = text.slice(caret).replace(/^ /, "")
    setText(text.slice(0, start) + inserted + rest, start + inserted.length)
    setActive(0)
    textareaRef.current?.focus()
    onPick?.(command)
  }

  function handleKey(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (!open) return false
    if (event.key === "ArrowDown") setActive((index + 1) % found.length)
    else if (event.key === "ArrowUp")
      setActive((index - 1 + found.length) % found.length)
    else if (event.key === "Enter" || event.key === "Tab") pick(found[index])
    else if (event.key === "Escape") setClosedFor(word)
    else return false
    return true
  }

  React.useEffect(() => {
    const handlers = keyHandlers.current
    handlers.add(handleKey)
    return () => void handlers.delete(handleKey)
  })

  // Tell the text box which row is active, so screen readers can follow.
  React.useEffect(() => {
    if (!open) return
    setList({ id, activeId: `${id}-${index}` })
    listRef.current
      ?.querySelector("[aria-selected=true]")
      ?.scrollIntoView({ block: "nearest" })
    return () => setList(null)
  }, [open, id, index, setList])

  return (
    <PopoverPrimitive.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) setClosedFor(word)
      }}
    >
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner
          anchor={formRef}
          side="top"
          align="start"
          sideOffset={6}
          collisionPadding={8}
          className="isolate z-50"
        >
          <PopoverPrimitive.Popup
            data-slot="prompt-input-commands"
            role="presentation"
            initialFocus={false}
            finalFocus={false}
            className={cn(
              "w-80 max-w-(--anchor-width) origin-(--transform-origin) rounded-lg bg-popover p-1 text-sm text-popover-foreground shadow-floating ring-1 ring-foreground/10 duration-100 outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 motion-reduce:animate-none",
              className
            )}
          >
            <div className="px-2 pt-1 pb-1.5 text-xs font-medium text-muted-foreground">
              {title}
            </div>
            <div
              ref={listRef}
              id={id}
              role="listbox"
              aria-label={title}
              className="max-h-64 scrollbar-thin overflow-y-auto overscroll-contain"
            >
              {found.map((command, position) => (
                <div
                  key={command.name}
                  id={`${id}-${position}`}
                  role="option"
                  aria-selected={position === index}
                  onPointerMove={() => setActive(position)}
                  // Keeps the caret in the text box.
                  onPointerDown={(event) => event.preventDefault()}
                  onClick={() => pick(command)}
                  className="flex cursor-default items-center gap-2 rounded-md px-2 py-1.5 select-none aria-selected:bg-accent aria-selected:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-muted-foreground [&_svg:not([class*='size-'])]:size-4"
                >
                  {command.icon}
                  <span className="shrink-0 font-medium">
                    {trigger}
                    {command.name}
                  </span>
                  {command.description ? (
                    <span className="min-w-0 truncate text-muted-foreground">
                      {command.description}
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export {
  PromptInput,
  PromptInputAttach,
  PromptInputCommands,
  PromptInputFiles,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputToolbar,
  usePromptInput,
  type PromptInputCommand,
  type PromptInputFile,
  type PromptInputStatus,
}
